"use client";

import Image from "next/image";
import { Briefcase } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { EstateAgent } from "@/lib/estate-agents";
import { cn } from "@/lib/utils";

type AgentExperienceModalProps = {
  agent: EstateAgent | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

function ExperienceTimeline({ milestones }: { milestones: EstateAgent["experience"] }) {
  return (
    <ol className="relative space-y-0">
      {milestones.map((item, index) => {
        const isLast = index === milestones.length - 1;

        return (
          <li key={`${item.year}-${item.title}`} className="relative flex gap-4 pb-8 last:pb-0">
            {!isLast ? (
              <span
                aria-hidden
                className="absolute left-[1.125rem] top-10 bottom-0 w-px bg-border"
              />
            ) : null}

            <div className="relative z-10 flex w-9 shrink-0 flex-col items-center pt-0.5">
              <span
                aria-hidden
                className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-muted"
              >
                <Briefcase className="h-3.5 w-3.5 text-foreground/70" strokeWidth={1.75} />
              </span>
            </div>

            <div className="min-w-0 flex-1 pt-0.5">
              <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                <span className="font-display text-sm font-bold tabular-nums text-foreground">
                  {item.year}
                </span>
                <span className="text-sm font-semibold text-foreground">{item.title}</span>
              </div>
              {item.organization ? (
                <p className="mt-0.5 text-xs font-medium text-muted-foreground">
                  {item.organization}
                </p>
              ) : null}
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {item.description}
              </p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

export function AgentExperienceModal({ agent, open, onOpenChange }: AgentExperienceModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className={cn(
          "max-h-[min(90vh,820px)] max-w-2xl gap-0 overflow-hidden border-border p-0 sm:max-w-3xl",
          "[&>button]:right-4 [&>button]:top-4 [&>button]:z-20",
        )}
      >
        {agent ? (
          <div className="flex max-h-[min(90vh,820px)] flex-col overflow-hidden sm:flex-row">
            <div className="shrink-0 border-b border-border bg-muted/30 p-6 sm:w-[min(100%,16rem)] sm:border-b-0 sm:border-r">
              <div className="relative mx-auto aspect-square w-full max-w-[12rem] overflow-hidden rounded-2xl sm:max-w-none">
                <Image
                  src={agent.image}
                  alt={agent.alt}
                  fill
                  className="object-cover object-top"
                  sizes="240px"
                />
              </div>
              <DialogHeader className="mt-5 space-y-2 text-left">
                <DialogTitle className="font-display text-xl">{agent.name}</DialogTitle>
                <DialogDescription asChild>
                  <div className="space-y-2 text-left">
                    <p className="text-sm font-medium text-foreground">{agent.role}</p>
                    <p className="text-xs text-muted-foreground">{agent.specialty}</p>
                    <p className="text-sm leading-relaxed text-muted-foreground">{agent.bio}</p>
                  </div>
                </DialogDescription>
              </DialogHeader>
            </div>

            <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
              <div className="border-b border-border px-6 py-4">
                <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-muted-foreground">
                  Career experience
                </p>
                <h3 className="font-display mt-1 text-lg font-semibold text-foreground">
                  Expert timeline
                </h3>
              </div>

              <div className="overflow-y-auto px-6 py-5">
                <ExperienceTimeline milestones={agent.experience} />
              </div>
            </div>
          </div>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}
