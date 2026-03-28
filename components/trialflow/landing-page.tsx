import Link from "next/link";
import { ArrowRight, BrainCircuit, FileSearch, ShieldCheck, Sparkles, Workflow } from "lucide-react";

import { SiteHeader } from "@/components/trialflow/site-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const steps = [
  {
    icon: FileSearch,
    title: "Upload coordinator packets",
    description:
      "Drop in messy consult notes, pathology, genomics, and labs. TrialFlow normalizes the packet into a structured patient summary.",
  },
  {
    icon: BrainCircuit,
    title: "Review explainable extraction",
    description:
      "Every key field is tied back to evidence snippets, so coordinators can quickly validate receptor status, biomarkers, therapies, and gaps.",
  },
  {
    icon: Workflow,
    title: "Rank likely trial options",
    description:
      "A focused metastatic breast cancer trial set is scored into likely matches, blockers, and missing information for fast prescreening.",
  },
];

const reasons = [
  "Trial coordinators lose hours translating fragmented notes into a study-specific patient snapshot.",
  "Generic trial search tools surface long lists, but not the operational context needed to decide who is worth deeper review.",
  "Prescreening bottlenecks slow enrollment, create follow-up churn, and make protocol nuance hard to track consistently.",
];

export function LandingPage() {
  return (
    <div className="min-h-screen">
      <SiteHeader />

      <main>
        <section className="mx-auto grid max-w-7xl gap-12 px-4 pb-14 pt-12 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:pt-20">
          <div className="flex flex-col justify-center">
            <Badge variant="info" className="mb-5 w-fit">
              Workflow-first AI for oncology trial coordinators
            </Badge>
            <h1 className="max-w-3xl text-5xl font-semibold leading-[1.02] tracking-tight text-slate-950 sm:text-6xl">
              Prescreen metastatic breast cancer patients into the right trials, faster.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              TrialFlow turns messy patient packets into a structured summary, explains likely trial
              matches, flags blockers, and drafts a coordinator-ready note in one calm workspace.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button asChild size="lg">
                <Link href="/workspace">
                  Launch interactive demo
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="secondary" size="lg">
                <a href="#preview">See product preview</a>
              </Button>
            </div>
            <div className="mt-10 flex flex-wrap gap-3 text-sm text-slate-600">
              <div className="rounded-full bg-white/80 px-4 py-2 shadow-sm ring-1 ring-slate-200">
                12 curated MBC trials
              </div>
              <div className="rounded-full bg-white/80 px-4 py-2 shadow-sm ring-1 ring-slate-200">
                Explainable field extraction
              </div>
              <div className="rounded-full bg-white/80 px-4 py-2 shadow-sm ring-1 ring-slate-200">
                Coordinator handoff note
              </div>
            </div>
          </div>

          <div id="preview" className="relative">
            <div className="absolute -left-10 top-10 hidden h-36 w-36 rounded-full bg-sky-200/60 blur-3xl lg:block" />
            <div className="absolute -right-10 bottom-8 hidden h-36 w-36 rounded-full bg-emerald-200/60 blur-3xl lg:block" />
            <Card className="overflow-hidden border-white/70">
              <CardContent className="p-0">
                <div className="border-b border-slate-100 bg-slate-50 px-5 py-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm font-semibold text-slate-900">Coordinator workspace</div>
                      <div className="mt-1 text-sm text-slate-500">
                        Structured extraction, trial ranking, and note generation in one view
                      </div>
                    </div>
                    <Badge variant="success">Live demo</Badge>
                  </div>
                </div>
                <div className="grid gap-4 bg-gradient-to-b from-white to-slate-50 p-5 lg:grid-cols-[0.72fr_1fr_0.9fr]">
                  <div className="rounded-3xl border border-slate-100 bg-white p-4">
                    <div className="text-xs uppercase tracking-[0.24em] text-slate-400">
                      Documents
                    </div>
                    <div className="mt-4 space-y-3">
                      {["Consult note", "Pathology", "Genomics"].map((item) => (
                        <div key={item} className="rounded-2xl bg-slate-50 p-3">
                          <div className="text-sm font-medium text-slate-800">{item}</div>
                          <div className="mt-1 text-xs text-slate-500">Evidence-linked extraction</div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="rounded-3xl border border-slate-100 bg-white p-4">
                    <div className="flex items-center justify-between">
                      <div className="text-xs uppercase tracking-[0.24em] text-slate-400">
                        Patient summary
                      </div>
                      <Badge variant="info">HER2-low</Badge>
                    </div>
                    <div className="mt-4 grid gap-3 sm:grid-cols-2">
                      {[
                        ["Cancer type", "Metastatic breast cancer"],
                        ["Receptor profile", "ER+/PR+, HER2-low"],
                        ["Biomarkers", "PIK3CA, ESR1"],
                        ["ECOG", "1"],
                      ].map(([label, value]) => (
                        <div key={label} className="rounded-2xl bg-slate-50 p-3">
                          <div className="text-xs text-slate-500">{label}</div>
                          <div className="mt-1 text-sm font-medium text-slate-900">{value}</div>
                        </div>
                      ))}
                    </div>
                    <div className="mt-4 rounded-3xl bg-sky-50 p-4">
                      <div className="text-sm font-medium text-slate-900">Evidence-backed extraction</div>
                      <div className="mt-2 text-sm leading-6 text-slate-600">
                        “ER 80%, PR 20%, HER2 IHC 1+…” surfaced from pathology and linked directly to the summary.
                      </div>
                    </div>
                  </div>
                  <div className="rounded-3xl border border-slate-100 bg-white p-4">
                    <div className="flex items-center justify-between">
                      <div className="text-xs uppercase tracking-[0.24em] text-slate-400">
                        Ranked trials
                      </div>
                      <Badge variant="warning">3 to review</Badge>
                    </div>
                    <div className="mt-4 space-y-3">
                      {[
                        ["PH2 HER2-Low ADC", "Strong Fit", "Score 89"],
                        ["PI3K Pathway Basket", "Promising", "Score 83"],
                        ["ESR1 SERD Combo", "Promising", "Score 79"],
                      ].map(([title, label, meta], index) => (
                        <div key={title} className="rounded-2xl border border-slate-100 p-3">
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <div className="text-sm font-medium text-slate-900">{title}</div>
                              <div className="mt-1 text-xs text-slate-500">{meta}</div>
                            </div>
                            <Badge variant={index === 0 ? "success" : "info"}>{label}</Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        <section id="how-it-works" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex max-w-3xl flex-col gap-4">
            <Badge variant="default" className="w-fit">
              How it works
            </Badge>
            <h2 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              Purpose-built for the prescreening workflow, not generic trial search.
            </h2>
            <p className="text-lg leading-8 text-slate-600">
              TrialFlow focuses on the operational handoff between messy patient information and a
              coordinator’s next outreach decision.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <Card key={step.title}>
                  <CardContent className="p-6">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-50 text-sky-700">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-5 text-xl font-semibold text-slate-950">{step.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-slate-600">{step.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        <section id="why-now" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <Card className="overflow-hidden">
            <CardContent className="grid gap-10 p-8 lg:grid-cols-[0.9fr_1.1fr] lg:p-10">
              <div>
                <Badge variant="success" className="w-fit">
                  Why coordinators need it
                </Badge>
                <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950">
                  Enrollment work is nuanced, repetitive, and still painfully manual.
                </h2>
                <p className="mt-4 text-base leading-8 text-slate-600">
                  TrialFlow is designed as a narrow vertical wedge: one disease area, one user, one
                  operational bottleneck. That focus makes the experience feel trustworthy and usable.
                </p>
              </div>
              <div className="grid gap-4">
                {reasons.map((reason) => (
                  <div
                    key={reason}
                    className="rounded-[24px] border border-slate-100 bg-slate-50/80 p-5 text-sm leading-7 text-slate-700"
                  >
                    {reason}
                  </div>
                ))}
                <div className="rounded-[24px] bg-slate-950 p-6 text-white shadow-glow">
                  <div className="flex items-center gap-3 text-sm font-medium text-sky-200">
                    <ShieldCheck className="h-4 w-4" />
                    Trust-building by design
                  </div>
                  <p className="mt-3 text-sm leading-7 text-slate-200">
                    Every recommendation is framed as prescreening support with evidence, blockers,
                    and missing information. No black-box eligibility claims.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>
      </main>

      <footer className="border-t border-white/70 bg-white/70">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-8 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div>TrialFlow demo MVP for oncology trial coordinators.</div>
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-sky-600" />
            Frontend-first, mock-data powered, investor-demo ready
          </div>
        </div>
      </footer>
    </div>
  );
}
