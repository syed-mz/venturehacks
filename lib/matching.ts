import { MatchResult, PatientProfile, TrialProfile } from "@/lib/types";

function textIncludesAny(text: string, needles: string[]) {
  const haystack = text.toLowerCase();
  return needles.some((needle) => haystack.includes(needle.toLowerCase()));
}

function profileMentions(patient: PatientProfile, phrase: string) {
  const corpus = [
    patient.cancerType,
    patient.metastaticStatus,
    patient.receptorStatus.hr,
    patient.receptorStatus.her2,
    patient.receptorStatus.pdl1 ?? "",
    patient.progressionStatus,
    ...patient.biomarkers,
    ...patient.priorTherapies,
  ].join(" ");

  return corpus.toLowerCase().includes(phrase.toLowerCase());
}

export function rankTrials(patient: PatientProfile, trials: TrialProfile[]) {
  const results: MatchResult[] = trials.map((trial) => {
    let score = 45;
    const reasons: string[] = [];
    const blockers: string[] = [];
    const missingInfo: string[] = [];
    const evidence: string[] = [];

    if (!trial.diseaseRequirement.toLowerCase().includes("breast")) {
      score -= 40;
      blockers.push("Disease area does not align with metastatic breast cancer.");
    } else {
      score += 8;
    }

    if (profileMentions(patient, "triple-negative") && textIncludesAny(trial.diseaseRequirement, ["triple-negative", "tnbc"])) {
      score += 22;
      reasons.push("Disease subtype aligns with triple-negative requirement.");
      evidence.push("Receptor profile confirms triple-negative metastatic disease.");
    }

    if (profileMentions(patient, "hr-positive") || profileMentions(patient, "ER+")) {
      if (textIncludesAny(trial.diseaseRequirement, ["hr-positive", "ER-positive", "endocrine"])) {
        score += 18;
        reasons.push("HR-positive disease aligns with trial population.");
      }
    }

    if (profileMentions(patient, "her2-low") && textIncludesAny(trial.diseaseRequirement + trial.biomarkerRequirements.join(" "), ["HER2-low"])) {
      score += 18;
      reasons.push("HER2-low status is directly relevant to this study.");
      evidence.push("Pathology supports HER2-low phenotype.");
    }

    if (profileMentions(patient, "HER2 amplified") && textIncludesAny(trial.diseaseRequirement + trial.biomarkerRequirements.join(" "), ["HER2-positive", "HER2 amplified", "IHC 3+"])) {
      score += 22;
      reasons.push("HER2-positive disease matches biomarker criteria.");
    }

    patient.biomarkers.forEach((marker) => {
      if (textIncludesAny(trial.biomarkerRequirements.join(" "), [marker.split(" ")[0]])) {
        score += 10;
        reasons.push(`${marker} may satisfy biomarker enrichment criteria.`);
      }
    });

    trial.priorTherapyRequirements.forEach((requirement) => {
      const normalizedRequirement = requirement.toLowerCase().replace("prior ", "");
      const hasTherapy = patient.priorTherapies.some((therapy) =>
        therapy.toLowerCase().includes(normalizedRequirement),
      );

      if (hasTherapy) {
        score += 6;
      }

      if (!hasTherapy && requirement.toLowerCase().includes("ecog")) {
        if (!patient.ecog) {
          missingInfo.push("Performance status is not documented in the patient documents.");
        } else if (patient.ecog !== "0" && patient.ecog !== "1") {
          blockers.push(`ECOG ${patient.ecog} may exceed protocol threshold.`);
        }
      }
    });

    if (!patient.ecog) {
      score -= 8;
      missingInfo.push("ECOG performance status needs coordinator verification.");
    }

    patient.missingFields.forEach((field) => {
      if (textIncludesAny(field, ["lab", "bilirubin", "anc", "ecog"])) {
        missingInfo.push(`${field} is missing from extracted summary.`);
      }
    });

    trial.majorExclusions.forEach((exclusion) => {
      if (textIncludesAny(exclusion, ["brain"]) && patient.missingFields.some((field) => field.toLowerCase().includes("brain"))) {
        missingInfo.push("Baseline CNS imaging timing should be confirmed.");
      }
    });

    if (textIncludesAny(trial.priorTherapyRequirements.join(" "), ["prior immunotherapy"]) && patient.priorTherapies.some((therapy) => therapy.toLowerCase().includes("pembrolizumab"))) {
      score += 14;
      reasons.push("Prior immunotherapy exposure matches study design.");
    }

    if (textIncludesAny(trial.priorTherapyRequirements.join(" "), ["no prior trastuzumab deruxtecan"]) && patient.priorTherapies.some((therapy) => therapy.toLowerCase().includes("trastuzumab deruxtecan"))) {
      blockers.push("Prior trastuzumab deruxtecan exposure may exclude this patient.");
      score -= 18;
    }

    score = Math.max(18, Math.min(96, score - blockers.length * 6 - missingInfo.length * 2));

    const confidence: MatchResult["confidence"] =
      blockers.length > 1 ? "Low" : missingInfo.length > 2 ? "Moderate" : "High";

    const label: MatchResult["label"] =
      score >= 80 ? "Strong Fit" : score >= 64 ? "Promising" : "Needs Review";

    if (!reasons.length) {
      reasons.push("Receptor subtype and therapy history merit manual coordinator review.");
    }

    return {
      trialId: trial.id,
      score,
      label,
      reasons,
      blockers,
      missingInfo: Array.from(new Set(missingInfo)),
      evidence: Array.from(new Set(evidence)),
      confidence,
    };
  });

  return results.sort((a, b) => b.score - a.score);
}

export function generatePrescreenNote(patient: PatientProfile, trials: TrialProfile[], matches: MatchResult[]) {
  const topMatches = matches.slice(0, 3).map((match, index) => {
    const trial = trials.find((item) => item.id === match.trialId);
    return `${index + 1}. ${trial?.title} (${match.label}, score ${match.score}) - ${match.reasons[0]}`;
  });

  const blockers = matches
    .slice(0, 3)
    .flatMap((match) => match.blockers)
    .filter(Boolean);

  const missing = Array.from(
    new Set(matches.slice(0, 3).flatMap((match) => match.missingInfo).filter(Boolean)),
  );

  return `TrialFlow prescreen note

Patient summary
${patient.name} is a ${patient.age}-year-old with ${patient.cancerType.toLowerCase()}, ${patient.receptorStatus.hr}, ${patient.receptorStatus.her2}, and ${patient.progressionStatus.toLowerCase()}. Prior therapy includes ${patient.priorTherapies.join(", ")}.

Likely trial matches
${topMatches.join("\n")}

Key blockers
${blockers.length ? blockers.map((item) => `- ${item}`).join("\n") : "- No clear blocker identified from current documents."}

Next verification steps
${missing.length ? missing.map((item) => `- Confirm ${item.toLowerCase()}.`).join("\n") : "- Verify protocol-specific labs and imaging windows before outreach."}

Coordinator note
This output is intended for prescreening support only and does not represent a final eligibility determination.`;
}
