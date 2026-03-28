"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpDown,
  BrainCircuit,
  CheckCircle2,
  ChevronRight,
  Clipboard,
  FilePlus2,
  FileText,
  FlaskConical,
  HeartPulse,
  LoaderCircle,
  ScanSearch,
  ShieldAlert,
  Sparkles,
  Stethoscope,
  TriangleAlert,
  UserRoundSearch,
} from "lucide-react";

import { SiteHeader } from "@/components/trialflow/site-header";
import { TrialDetailsDrawer } from "@/components/trialflow/trial-details-drawer";
import { useToast } from "@/components/providers/toast-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { patients, trials } from "@/lib/mock-data";
import { generatePrescreenNote, rankTrials } from "@/lib/matching";
import { MatchResult, PatientProfile } from "@/lib/types";
import { cn, formatList } from "@/lib/utils";

type SortMode = "score" | "confidence" | "title";
type WorkspaceTab = "summary" | "note";

const summaryStats = [
  { label: "Focused disease area", value: "Metastatic breast cancer", icon: HeartPulse },
  { label: "Curated active trials", value: `${trials.length} seeded studies`, icon: FlaskConical },
  { label: "Workflow outcome", value: "Explainable prescreen note", icon: FileText },
];

function labelVariant(label: MatchResult["label"]) {
  if (label === "Strong Fit") return "success";
  if (label === "Promising") return "info";
  return "warning";
}

function confidenceVariant(confidence: MatchResult["confidence"]) {
  if (confidence === "High") return "success";
  if (confidence === "Moderate") return "warning";
  return "danger";
}

function sortMatches(matches: MatchResult[], sortMode: SortMode) {
  const sorted = [...matches];
  if (sortMode === "score") return sorted.sort((a, b) => b.score - a.score);
  if (sortMode === "title") {
    return sorted.sort((a, b) => {
      const trialA = trials.find((trial) => trial.id === a.trialId)?.title ?? "";
      const trialB = trials.find((trial) => trial.id === b.trialId)?.title ?? "";
      return trialA.localeCompare(trialB);
    });
  }
  const weight = { High: 3, Moderate: 2, Low: 1 };
  return sorted.sort((a, b) => weight[b.confidence] - weight[a.confidence] || b.score - a.score);
}

function ExtractionSkeleton() {
  return (
    <div className="grid gap-4">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className="rounded-3xl border border-slate-100 bg-slate-50 p-4">
            <div className="h-3 w-20 animate-pulse rounded-full bg-slate-200" />
            <div className="mt-3 h-5 w-40 animate-pulse rounded-full bg-slate-200" />
            <div className="mt-2 h-3 w-28 animate-pulse rounded-full bg-slate-200" />
          </div>
        ))}
      </div>
      <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-[28px] border border-slate-100 bg-slate-50 p-5">
          <div className="h-4 w-44 animate-pulse rounded-full bg-slate-200" />
          <div className="mt-4 space-y-3">
            {Array.from({ length: 3 }).map((_, index) => (
              <div key={index} className="rounded-2xl bg-white p-4">
                <div className="h-3 w-28 animate-pulse rounded-full bg-slate-200" />
                <div className="mt-3 h-3 w-full animate-pulse rounded-full bg-slate-200" />
                <div className="mt-2 h-3 w-3/4 animate-pulse rounded-full bg-slate-200" />
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-[28px] border border-slate-100 bg-slate-50 p-5">
          <div className="h-4 w-36 animate-pulse rounded-full bg-slate-200" />
          <div className="mt-4 space-y-3">
            {Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="h-16 animate-pulse rounded-2xl bg-white" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function TrialCard({
  match,
  patient,
  onOpen,
}: {
  match: MatchResult;
  patient: PatientProfile;
  onOpen: () => void;
}) {
  const trial = trials.find((item) => item.id === match.trialId);
  if (!trial) return null;

  return (
    <motion.button
      layout
      whileHover={{ y: -2 }}
      onClick={onOpen}
      className="w-full rounded-[26px] border border-white/80 bg-white p-4 text-left shadow-sm transition hover:border-sky-200 hover:shadow-card"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-sm font-semibold leading-6 text-slate-950">{trial.title}</div>
          <div className="mt-1 text-xs uppercase tracking-[0.18em] text-slate-400">
            {trial.phase} - {trial.status}
          </div>
        </div>
        <div className="rounded-2xl bg-slate-950 px-3 py-2 text-right text-white shadow-sm">
          <div className="text-lg font-semibold leading-none">{match.score}</div>
          <div className="mt-1 text-[10px] uppercase tracking-[0.18em] text-slate-300">score</div>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <Badge variant={labelVariant(match.label)}>{match.label}</Badge>
        <Badge variant={confidenceVariant(match.confidence)}>{match.confidence} confidence</Badge>
        <Badge variant="default">{trial.locations[0]}</Badge>
      </div>
      <p className="mt-4 text-sm leading-7 text-slate-600">{match.reasons[0]}</p>
      <div className="mt-4 rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-600">
        <span className="font-medium text-slate-900">{patient.name}</span> vs. {trial.diseaseRequirement}
      </div>
      <div className="mt-3 flex items-center justify-between text-sm">
        <div className="flex items-center gap-2 text-amber-700">
          <TriangleAlert className="h-4 w-4" />
          {match.blockers.length ? `${match.blockers.length} blocker(s)` : "No blockers surfaced"}
        </div>
        <div className="flex items-center gap-2 text-sky-700">
          Review details
          <ChevronRight className="h-4 w-4" />
        </div>
      </div>
    </motion.button>
  );
}

export function WorkspaceShell() {
  const { notify } = useToast();
  const [selectedPatientId, setSelectedPatientId] = React.useState(patients[0].id);
  const [sortMode, setSortMode] = React.useState<SortMode>("score");
  const [tab, setTab] = React.useState<WorkspaceTab>("summary");
  const [isAnalyzing, setIsAnalyzing] = React.useState(true);
  const [activeTrialId, setActiveTrialId] = React.useState<string | null>(null);
  const [drawerOpen, setDrawerOpen] = React.useState(false);

  const selectedPatient = React.useMemo(
    () => patients.find((patient) => patient.id === selectedPatientId) ?? patients[0],
    [selectedPatientId],
  );
  const matches = React.useMemo(() => rankTrials(selectedPatient, trials), [selectedPatient]);
  const sortedMatches = React.useMemo(() => sortMatches(matches, sortMode), [matches, sortMode]);
  const activeMatch = React.useMemo(
    () => sortedMatches.find((match) => match.trialId === activeTrialId) ?? sortedMatches[0] ?? null,
    [activeTrialId, sortedMatches],
  );
  const activeTrial = React.useMemo(
    () => trials.find((trial) => trial.id === activeMatch?.trialId) ?? null,
    [activeMatch],
  );
  const prescreenNote = React.useMemo(
    () => generatePrescreenNote(selectedPatient, trials, matches),
    [matches, selectedPatient],
  );

  React.useEffect(() => {
    const timeout = window.setTimeout(() => setIsAnalyzing(false), 1200);
    return () => window.clearTimeout(timeout);
  }, []);

  React.useEffect(() => {
    setActiveTrialId(sortedMatches[0]?.trialId ?? null);
  }, [selectedPatientId, sortMode, sortedMatches]);

  const simulateAnalysis = React.useCallback(() => {
    setIsAnalyzing(true);
    window.setTimeout(() => {
      setIsAnalyzing(false);
      notify(`Analysis complete for ${selectedPatient.name}.`);
    }, 1800);
  }, [notify, selectedPatient.name]);

  const copyNote = React.useCallback(async () => {
    try {
      await navigator.clipboard.writeText(prescreenNote);
      notify("Coordinator note copied to clipboard.");
    } catch {
      notify("Clipboard access unavailable, but the note is ready to review.");
    }
  }, [notify, prescreenNote]);

  return (
    <div className="min-h-screen">
      <SiteHeader compact />
      <main className="mx-auto max-w-[1600px] px-4 pb-10 pt-6 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="space-y-6"
        >
          <Card className="overflow-hidden bg-gradient-to-r from-slate-950 via-slate-900 to-sky-900 text-white">
            <CardContent className="grid gap-6 p-6 lg:grid-cols-[1.1fr_0.9fr] lg:p-8">
              <div>
                <Badge className="w-fit bg-white/10 text-sky-100 ring-1 ring-white/15" variant="default">
                  Demo workspace
                </Badge>
                <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
                  Coordinator-first prescreening for metastatic breast cancer trials
                </h1>
                <p className="mt-4 max-w-3xl text-base leading-8 text-slate-200">
                  Upload a patient packet, review explainable extraction, inspect ranked studies,
                  and hand off a note in one focused workflow.
                </p>
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                {summaryStats.map((stat) => {
                  const Icon = stat.icon;
                  return (
                    <div key={stat.label} className="rounded-[26px] border border-white/10 bg-white/10 p-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/10">
                        <Icon className="h-5 w-5 text-sky-100" />
                      </div>
                      <div className="mt-4 text-sm text-slate-300">{stat.label}</div>
                      <div className="mt-2 text-base font-semibold text-white">{stat.value}</div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-6 xl:grid-cols-[320px_minmax(0,1fr)_360px]">
            <Card className="dashboard-scroll h-fit overflow-hidden xl:sticky xl:top-24">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-100 text-sky-700">
                    <Stethoscope className="h-5 w-5" />
                  </div>
                  <div>
                    <CardTitle>Patient packets</CardTitle>
                    <CardDescription>Select or re-analyze a mock case.</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-5">
                <button
                  onClick={simulateAnalysis}
                  className="group w-full rounded-[28px] border border-dashed border-sky-200 bg-sky-50/80 p-5 text-left transition hover:border-sky-400 hover:bg-sky-50"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-sky-700 shadow-sm">
                      {isAnalyzing ? (
                        <LoaderCircle className="h-5 w-5 animate-spin" />
                      ) : (
                        <FilePlus2 className="h-5 w-5" />
                      )}
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-slate-950">
                        {isAnalyzing ? "Analyzing documents..." : "Upload or re-analyze packet"}
                      </div>
                      <div className="mt-1 text-sm leading-6 text-slate-600">
                        Simulate AI extraction from local demo files with realistic progress states.
                      </div>
                    </div>
                  </div>
                </button>

                <div className="space-y-3">
                  {patients.map((patient) => {
                    const selected = patient.id === selectedPatientId;
                    return (
                      <motion.button
                        key={patient.id}
                        whileHover={{ y: -1 }}
                        onClick={() => setSelectedPatientId(patient.id)}
                        className={cn(
                          "w-full rounded-[26px] border p-4 text-left transition",
                          selected
                            ? "border-sky-200 bg-sky-50 shadow-sm"
                            : "border-slate-100 bg-white hover:border-slate-200 hover:bg-slate-50",
                        )}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <div className="text-sm font-semibold text-slate-950">{patient.name}</div>
                            <div className="mt-1 text-xs uppercase tracking-[0.18em] text-slate-400">
                              {patient.careSite}
                            </div>
                          </div>
                          <Badge variant={selected ? "info" : "default"}>
                            {patient.receptorStatus.her2}
                          </Badge>
                        </div>
                        <div className="mt-3 text-sm leading-7 text-slate-600">
                          {patient.progressionStatus}
                        </div>
                        <div className="mt-3 flex flex-wrap gap-2">
                          <Badge variant="default">{patient.receptorStatus.hr}</Badge>
                          <Badge variant="default">Age {patient.age}</Badge>
                          <Badge variant="default">
                            {patient.ecog ? `ECOG ${patient.ecog}` : "ECOG missing"}
                          </Badge>
                        </div>
                      </motion.button>
                    );
                  })}
                </div>

                <div className="rounded-[26px] bg-slate-50 p-4">
                  <div className="flex items-center gap-2 text-sm font-medium text-slate-900">
                    <ScanSearch className="h-4 w-4 text-sky-600" />
                    Active documents
                  </div>
                  <div className="mt-4 space-y-3">
                    {selectedPatient.documents.map((document) => (
                      <div key={document.id} className="rounded-2xl bg-white p-3 shadow-sm">
                        <div className="flex items-center justify-between gap-3">
                          <div className="text-sm font-medium text-slate-900">{document.name}</div>
                          <Badge variant="default">{document.type}</Badge>
                        </div>
                        <div className="mt-2 text-sm leading-6 text-slate-600">{document.excerpt}</div>
                        <div className="mt-2 text-xs uppercase tracking-[0.18em] text-slate-400">
                          {document.updatedAt}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="space-y-6">
              <Card>
                <CardContent className="flex flex-wrap items-center justify-between gap-4 p-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-sky-100 text-sky-700">
                      <UserRoundSearch className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-lg font-semibold text-slate-950">{selectedPatient.name}</div>
                      <div className="text-sm text-slate-500">
                        Last updated {selectedPatient.lastUpdated} - {selectedPatient.careSite}
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <Button
                      variant={tab === "summary" ? "default" : "secondary"}
                      onClick={() => setTab("summary")}
                    >
                      Structured summary
                    </Button>
                    <Button
                      variant={tab === "note" ? "default" : "secondary"}
                      onClick={() => setTab("note")}
                    >
                      Prescreen note
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <AnimatePresence mode="wait">
                {isAnalyzing ? (
                  <motion.div
                    key="analyzing"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                  >
                    <Card>
                      <CardContent className="p-6">
                        <div className="mb-5 flex items-center gap-3 rounded-[24px] bg-sky-50 p-4 text-sky-900">
                          <LoaderCircle className="h-5 w-5 animate-spin" />
                          <div>
                            <div className="text-sm font-semibold">Analyzing uploaded patient packet</div>
                            <div className="text-sm text-sky-800/80">
                              Extracting receptor status, therapies, biomarkers, and evidence snippets.
                            </div>
                          </div>
                        </div>
                        <ExtractionSkeleton />
                      </CardContent>
                    </Card>
                  </motion.div>
                ) : tab === "summary" ? (
                  <motion.div
                    key="summary"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-6"
                  >
                    <Card>
                      <CardContent className="grid gap-4 p-6 sm:grid-cols-2 xl:grid-cols-3">
                        {[
                          ["Cancer type", selectedPatient.cancerType],
                          ["Stage", selectedPatient.stage],
                          ["Metastatic status", selectedPatient.metastaticStatus],
                          [
                            "Receptor profile",
                            `${selectedPatient.receptorStatus.hr}, ${selectedPatient.receptorStatus.her2}`,
                          ],
                          ["Biomarkers", formatList(selectedPatient.biomarkers)],
                          ["Progression", selectedPatient.progressionStatus],
                        ].map(([label, value]) => (
                          <div key={label} className="rounded-[24px] bg-slate-50 p-4">
                            <div className="text-xs uppercase tracking-[0.18em] text-slate-400">{label}</div>
                            <div className="mt-2 text-sm font-medium leading-7 text-slate-900">{value}</div>
                          </div>
                        ))}
                      </CardContent>
                    </Card>

                    <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
                      <Card>
                        <CardHeader>
                          <div className="flex items-center gap-3">
                            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-100 text-sky-700">
                              <BrainCircuit className="h-5 w-5" />
                            </div>
                            <div>
                              <CardTitle>Explainable extraction</CardTitle>
                              <CardDescription>
                                Structured fields tied directly to source evidence.
                              </CardDescription>
                            </div>
                          </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          {selectedPatient.evidenceSnippets.map((snippet) => (
                            <div key={`${snippet.field}-${snippet.label}`} className="rounded-[24px] border border-slate-100 p-4">
                              <div className="flex flex-wrap items-center gap-2">
                                <Badge variant="info">{snippet.field}</Badge>
                                <div className="text-sm font-semibold text-slate-900">{snippet.label}</div>
                              </div>
                              <p className="mt-3 text-sm leading-7 text-slate-600">{snippet.text}</p>
                              <div className="mt-3 text-xs uppercase tracking-[0.18em] text-slate-400">
                                Source: {snippet.source}
                              </div>
                            </div>
                          ))}
                        </CardContent>
                      </Card>

                      <div className="space-y-6">
                        <Card>
                          <CardHeader>
                            <CardTitle>Biomarkers and therapy history</CardTitle>
                            <CardDescription>Quick coordinator snapshot for fit review.</CardDescription>
                          </CardHeader>
                          <CardContent className="space-y-5">
                            <div>
                              <div className="text-sm font-medium text-slate-900">Biomarker chips</div>
                              <div className="mt-3 flex flex-wrap gap-2">
                                {selectedPatient.biomarkers.map((marker) => (
                                  <Badge key={marker} variant="info">
                                    {marker}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                            <div>
                              <div className="text-sm font-medium text-slate-900">Therapy timeline</div>
                              <div className="mt-3 space-y-3">
                                {selectedPatient.priorTherapies.map((therapy, index) => (
                                  <div key={therapy} className="flex gap-3">
                                    <div className="flex flex-col items-center">
                                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-950 text-xs font-semibold text-white">
                                        {index + 1}
                                      </div>
                                      {index !== selectedPatient.priorTherapies.length - 1 ? (
                                        <div className="mt-2 h-full w-px bg-slate-200" />
                                      ) : null}
                                    </div>
                                    <div className="rounded-2xl bg-slate-50 px-4 py-3 text-sm leading-7 text-slate-700">
                                      {therapy}
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </CardContent>
                        </Card>

                        <Card>
                          <CardHeader>
                            <CardTitle>Quality checks</CardTitle>
                            <CardDescription>
                              Confidence summary, labs, and coordinator follow-up items.
                            </CardDescription>
                          </CardHeader>
                          <CardContent className="space-y-4">
                            <div className="rounded-[24px] bg-emerald-50 p-4 text-sm leading-7 text-emerald-800">
                              <div className="flex items-center gap-2 font-medium">
                                <CheckCircle2 className="h-4 w-4" />
                                {selectedPatient.confidenceSummary}
                              </div>
                            </div>
                            <div className="grid gap-3">
                              {selectedPatient.keyLabs.map((lab) => (
                                <div key={lab.name} className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3">
                                  <div>
                                    <div className="text-sm font-medium text-slate-900">{lab.name}</div>
                                    <div className="text-sm text-slate-500">{lab.value}</div>
                                  </div>
                                  <Badge
                                    variant={
                                      lab.status === "normal"
                                        ? "success"
                                        : lab.status === "watch"
                                          ? "warning"
                                          : "danger"
                                    }
                                  >
                                    {lab.status}
                                  </Badge>
                                </div>
                              ))}
                            </div>
                            <div className="rounded-[24px] bg-amber-50 p-4">
                              <div className="flex items-center gap-2 text-sm font-medium text-amber-900">
                                <TriangleAlert className="h-4 w-4" />
                                Missing fields to verify
                              </div>
                              <div className="mt-3 flex flex-wrap gap-2">
                                {selectedPatient.missingFields.map((field) => (
                                  <Badge key={field} variant="warning">
                                    {field}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="note"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                  >
                    <Card>
                      <CardHeader>
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div>
                            <CardTitle>Coordinator handoff note</CardTitle>
                            <CardDescription>
                              Export-style summary for prescreen coordination and study outreach.
                            </CardDescription>
                          </div>
                          <Button onClick={copyNote}>
                            <Clipboard className="h-4 w-4" />
                            Copy note
                          </Button>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-sm">
                          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-dashed border-slate-200 pb-4">
                            <div>
                              <div className="text-xs uppercase tracking-[0.24em] text-slate-400">
                                TrialFlow prescreen note
                              </div>
                              <div className="mt-2 text-xl font-semibold text-slate-950">
                                {selectedPatient.name} - metastatic breast cancer
                              </div>
                            </div>
                            <Badge variant="info">Demo generated note</Badge>
                          </div>
                          <pre className="mt-6 whitespace-pre-wrap font-sans text-sm leading-8 text-slate-700">
                            {prescreenNote}
                          </pre>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <Card className="dashboard-scroll h-fit overflow-hidden xl:sticky xl:top-24">
              <CardHeader>
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <CardTitle>Ranked trial matches</CardTitle>
                    <CardDescription>Explainable ranking for coordinator review.</CardDescription>
                  </div>
                  <Badge variant="success">{sortedMatches.length} trials</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="rounded-[24px] bg-slate-50 p-3">
                  <div className="mb-2 flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-slate-400">
                    <ArrowUpDown className="h-3.5 w-3.5" />
                    Sort matches
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { label: "Score", value: "score" },
                      { label: "Confidence", value: "confidence" },
                      { label: "Title", value: "title" },
                    ].map((option) => (
                      <button
                        key={option.value}
                        onClick={() => setSortMode(option.value as SortMode)}
                        className={cn(
                          "rounded-full px-3 py-2 text-sm font-medium transition",
                          sortMode === option.value
                            ? "bg-slate-950 text-white"
                            : "bg-white text-slate-600 hover:bg-slate-100",
                        )}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="rounded-[24px] bg-gradient-to-r from-sky-50 to-emerald-50 p-4">
                  <div className="flex items-center gap-2 text-sm font-semibold text-slate-950">
                    <Sparkles className="h-4 w-4 text-sky-700" />
                    Top recommendation
                  </div>
                  <div className="mt-2 text-sm leading-7 text-slate-600">
                    {sortedMatches[0]
                      ? `${trials.find((trial) => trial.id === sortedMatches[0].trialId)?.title} leads based on subtype, therapy history, and current evidence.`
                      : "No trial recommendations available."}
                  </div>
                </div>

                <div className="space-y-3">
                  {sortedMatches.map((match) => (
                    <TrialCard
                      key={match.trialId}
                      match={match}
                      patient={selectedPatient}
                      onOpen={() => {
                        setActiveTrialId(match.trialId);
                        setDrawerOpen(true);
                      }}
                    />
                  ))}
                </div>

                <div className="rounded-[24px] bg-slate-50 p-4 text-sm leading-7 text-slate-600">
                  <div className="flex items-center gap-2 font-medium text-slate-900">
                    <ShieldAlert className="h-4 w-4 text-slate-700" />
                    Safety framing
                  </div>
                  TrialFlow supports prescreening only. Final eligibility still requires protocol,
                  investigator, and site-level review.
                </div>
              </CardContent>
            </Card>
          </div>
        </motion.div>
      </main>

      <TrialDetailsDrawer
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
        trial={activeTrial}
        match={activeMatch}
        patient={selectedPatient}
      />
    </div>
  );
}
