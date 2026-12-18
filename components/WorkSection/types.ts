import type { CareerItem } from "@web/data/resume";

export interface WorkInfo {
  title: string;
  role: string;
  startDate: string;
  endDate: string;
  details: CareerItem[];
}
