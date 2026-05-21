"use client";

import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

type ParsedMetric = {
  prefix: string;
  end: number;
  suffix: string;
  useGrouping: boolean;
};

function easeOutCubic(progress: number) {
  return 1 - Math.pow(1 - progress, 3);
}

function parseMetricValue(value: string): ParsedMetric {
  const trimmed = value.trim();
  const prefix = trimmed.startsWith("$") ? "$" : "";
  const rest = prefix ? trimmed.slice(1) : trimmed;
  const match = rest.match(/^([\d,]+)(.*)$/);

  if (!match) {
    return { prefix, end: 0, suffix: value, useGrouping: false };
  }

  const numericPart = match[1];
  const end = Number(numericPart.replace(/,/g, ""));

  return {
    prefix,
    end: Number.isFinite(end) ? end : 0,
    suffix: match[2] ?? "",
    useGrouping: numericPart.includes(","),
  };
}

function formatCount(current: number, useGrouping: boolean) {
  const rounded = Math.round(current);
  return useGrouping ? rounded.toLocaleString("en-AU") : String(rounded);
}

type CountUpProps = {
  value: string;
  className?: string;
  duration?: number;
};

export function CountUp({ value, className, duration = 2000 }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);
  const parsed = parseMetricValue(value);

  const [display, setDisplay] = useState(() => `${parsed.prefix}0${parsed.suffix}`);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const { prefix, end, suffix, useGrouping } = parseMetricValue(value);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || hasAnimated.current) return;
        hasAnimated.current = true;

        const startTime = performance.now();

        const animate = (now: number) => {
          const progress = Math.min((now - startTime) / duration, 1);
          const current = end * easeOutCubic(progress);
          setDisplay(`${prefix}${formatCount(current, useGrouping)}${suffix}`);

          if (progress < 1) {
            requestAnimationFrame(animate);
          }
        };

        requestAnimationFrame(animate);
      },
      { threshold: 0.35 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [value, duration]);

  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      {display}
    </span>
  );
}
