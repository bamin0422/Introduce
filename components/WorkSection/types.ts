import type { Visual } from "@web/components/viz";

export interface WorkInfo {
  title: string;
  role: string;
  startDate: string;
  endDate: string;
  details: WorkDetailInfo[];
}

export interface WorkDetailInfo {
  title: string;
  problem: string;
  actions: string[];
  results: string[];
  techStack: string;
  detailLink?: { label: string; href: string };
  visuals?: Visual[];
}
