import Link from "next/link";
import { ArrowRight, Sparkles, Stethoscope } from "lucide-react";

import { Button } from "@/components/ui/button";

type SiteHeaderProps = {
  compact?: boolean;
};

export function SiteHeader({ compact = false }: SiteHeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-white/70 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-100 text-sky-700 shadow-sm">
            <Stethoscope className="h-5 w-5" />
          </div>
          <div>
            <div className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-700">
              TrialFlow
            </div>
            <div className="text-sm text-slate-500">AI prescreening copilot</div>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 text-sm text-slate-600 md:flex">
          <a href="/#how-it-works" className="transition hover:text-slate-950">
            How it works
          </a>
          <a href="/#why-now" className="transition hover:text-slate-950">
            Why coordinators
          </a>
          {!compact ? (
            <a href="/#preview" className="transition hover:text-slate-950">
              Product preview
            </a>
          ) : null}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-2 rounded-full bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600 md:flex">
            <Sparkles className="h-3.5 w-3.5 text-sky-600" />
            Metastatic breast cancer demo
          </div>
          <Button asChild variant={compact ? "secondary" : "default"}>
            <Link href="/workspace">
              Enter demo
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
