import type { Visual } from "@web/components/viz";

export interface WorkInfo {
  title: string;
  role: string;
  startDate: string;
  endDate: string;
  details: WorkDetailInfo[];
}

import type { Metric } from "@web/components/ui/metrics";

export interface WorkDetailInfo {
  keyword?: string;
  metrics?: Metric[];
  title: string;
  problem: string;
  actions: string[];
  results: string[];
  techStack: string;
  detailLink?: { label: string; href: string };
  visuals?: Visual[];
}
