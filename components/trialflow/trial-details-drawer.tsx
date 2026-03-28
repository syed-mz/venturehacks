"use client";

import { Building2, CircleAlert, ClipboardCheck, FlaskConical, MapPin, ShieldAlert } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Card, CardContent } from "@/components/ui/card";
import { MatchResult, PatientProfile, TrialProfile } from "@/lib/types";
import { formatList } from "@/lib/utils";

type TrialDetailsDrawerProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  trial: TrialProfile | null;
  match: MatchResult | null;
  patient: PatientProfile;
};

export function TrialDetailsDrawer({
  open,
  onOpenChange,
  trial,
  match,
  patient,
}: TrialDetailsDrawerProps) {
  if (!trial || !match) {
    return null;
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl">
        <div className="pr-10">
          <div className="flex flex-wrap items-center gap-3">
            <Badge variant="info">{trial.phase}</Badge>
            <Badge variant={match.label === "Strong Fit" ? "success" : match.label === "Promising" ? "info" : "warning"}>
              {match.label}
            </Badge>
            <Badge variant={match.confidence === "High" ? "success" : match.confidence === "Moderate" ? "warning" : "danger"}>
              {match.confidence} confidence
            </Badge>
          </div>
          <DialogTitle className="mt-5 text-2xl font-semibold text-slate-950">
            {trial.title}
          </DialogTitle>
          <DialogDescription className="mt-3 text-base leading-7 text-slate-600">
            {trial.summary}
          </DialogDescription>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <Card className="rounded-3xl">
            <CardContent className="space-y-3 p-5">
              <div className="flex items-center gap-2 text-sm font-medium text-slate-900">
                <FlaskConical className="h-4 w-4 text-sky-600" />
                Trial profile
              </div>
              <div className="text-sm text-slate-600">Status: {trial.status}</div>
              <div className="text-sm text-slate-600">
                Locations: {formatList(trial.locations)}
              </div>
              <div className="text-sm text-slate-600">
                Disease requirement: {trial.diseaseRequirement}
              </div>
            </CardContent>
          </Card>
          <Card className="rounded-3xl">
            <CardContent className="space-y-3 p-5">
              <div className="flex items-center gap-2 text-sm font-medium text-slate-900">
                <Building2 className="h-4 w-4 text-emerald-600" />
                Coordinator fit
              </div>
              <div className="text-sm text-slate-600">
                Patient: {patient.name} at {patient.careSite}
              </div>
              <div className="text-sm text-slate-600">Composite score: {match.score}</div>
              <div className="text-sm text-slate-600">
                Contact: {trial.contactInfo}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="mt-6 grid gap-4">
          <Card className="rounded-3xl">
            <CardContent className="p-5">
              <div className="flex items-center gap-2 text-sm font-medium text-slate-900">
                <ClipboardCheck className="h-4 w-4 text-sky-600" />
                Why this patient may match
              </div>
              <div className="mt-4 space-y-3">
                {match.reasons.map((reason) => (
                  <div key={reason} className="rounded-2xl bg-sky-50 px-4 py-3 text-sm leading-7 text-slate-700">
                    {reason}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-4 lg:grid-cols-2">
            <Card className="rounded-3xl">
              <CardContent className="p-5">
                <div className="flex items-center gap-2 text-sm font-medium text-slate-900">
                  <ShieldAlert className="h-4 w-4 text-rose-600" />
                  Blockers and exclusions
                </div>
                <div className="mt-4 space-y-3">
                  {match.blockers.length ? (
                    match.blockers.map((item) => (
                      <div key={item} className="rounded-2xl bg-rose-50 px-4 py-3 text-sm leading-7 text-rose-800">
                        {item}
                      </div>
                    ))
                  ) : (
                    <div className="rounded-2xl bg-emerald-50 px-4 py-3 text-sm leading-7 text-emerald-800">
                      No hard blocker surfaced from the current packet.
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            <Card className="rounded-3xl">
              <CardContent className="p-5">
                <div className="flex items-center gap-2 text-sm font-medium text-slate-900">
                  <CircleAlert className="h-4 w-4 text-amber-600" />
                  Missing information
                </div>
                <div className="mt-4 space-y-3">
                  {match.missingInfo.length ? (
                    match.missingInfo.map((item) => (
                      <div key={item} className="rounded-2xl bg-amber-50 px-4 py-3 text-sm leading-7 text-amber-800">
                        {item}
                      </div>
                    ))
                  ) : (
                    <div className="rounded-2xl bg-slate-50 px-4 py-3 text-sm leading-7 text-slate-700">
                      No immediate data gap surfaced for this trial.
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="rounded-3xl">
            <CardContent className="p-5">
              <div className="flex items-center gap-2 text-sm font-medium text-slate-900">
                <MapPin className="h-4 w-4 text-sky-600" />
                Inclusion, exclusion, and evidence
              </div>
              <div className="mt-5 grid gap-4 lg:grid-cols-2">
                <div className="rounded-3xl bg-slate-50 p-4">
                  <div className="text-sm font-medium text-slate-900">Inclusion summary</div>
                  <ul className="mt-3 space-y-2 text-sm leading-7 text-slate-600">
                    {trial.biomarkerRequirements.map((item) => (
                      <li key={item}>- {item}</li>
                    ))}
                    {trial.priorTherapyRequirements.map((item) => (
                      <li key={item}>- {item}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-3xl bg-slate-50 p-4">
                  <div className="text-sm font-medium text-slate-900">Exclusion summary</div>
                  <ul className="mt-3 space-y-2 text-sm leading-7 text-slate-600">
                    {trial.majorExclusions.map((item) => (
                      <li key={item}>- {item}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="mt-5 space-y-3">
                {patient.evidenceSnippets.map((snippet) => (
                  <div key={`${snippet.field}-${snippet.label}`} className="rounded-3xl border border-slate-100 p-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="default">{snippet.field}</Badge>
                      <div className="text-sm font-medium text-slate-900">{snippet.label}</div>
                    </div>
                    <div className="mt-3 text-sm leading-7 text-slate-600">{snippet.text}</div>
                    <div className="mt-2 text-xs uppercase tracking-[0.18em] text-slate-400">
                      Source: {snippet.source}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </DialogContent>
    </Dialog>
  );
}
