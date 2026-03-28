export type EvidenceSnippet = {
  field: string;
  label: string;
  text: string;
  source: string;
};

export type KeyLab = {
  name: string;
  value: string;
  status: "normal" | "watch" | "low";
};

export type PatientDocument = {
  id: string;
  name: string;
  type: "Oncology Note" | "Pathology" | "Genomics" | "Labs";
  updatedAt: string;
  excerpt: string;
};

export type PatientProfile = {
  id: string;
  name: string;
  cancerType: string;
  stage: string;
  metastaticStatus: string;
  receptorStatus: {
    hr: string;
    her2: string;
    pdl1?: string;
  };
  biomarkers: string[];
  priorTherapies: string[];
  progressionStatus: string;
  age: number;
  ecog: string | null;
  keyLabs: KeyLab[];
  missingFields: string[];
  confidenceSummary: string;
  careSite: string;
  lastUpdated: string;
  documents: PatientDocument[];
  evidenceSnippets: EvidenceSnippet[];
};

export type TrialProfile = {
  id: string;
  title: string;
  phase: string;
  status: string;
  locations: string[];
  diseaseRequirement: string;
  biomarkerRequirements: string[];
  priorTherapyRequirements: string[];
  majorExclusions: string[];
  summary: string;
  contactInfo: string;
};

export type MatchResult = {
  trialId: string;
  score: number;
  label: "Strong Fit" | "Promising" | "Needs Review";
  reasons: string[];
  blockers: string[];
  missingInfo: string[];
  evidence: string[];
  confidence: "High" | "Moderate" | "Low";
};
