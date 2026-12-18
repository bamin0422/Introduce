import type { Visual } from "@web/components/viz";

import type { Metric } from "@web/components/ui/metrics";

export interface ProjectInfo {
  keyword?: string;
  metrics?: Metric[];
  title: string;
  urlList?: UrlInfo[];
  startDate: string;
  endDate: string;
  problem: string;
  actions: string[];
  results: string[];
  techStack: string;
  /** 제목 옆 3D 아이콘 (public/images/icons/<icon>.webp) */
  icon?: string;
  /** 본문 아래 도표 */
  visuals?: Visual[];
  /** 있으면 카드 전체가 이 사이트 안 경로로 이동한다 */
  href?: string;
  image?: string;
  imageAlt?: string;
}

export interface UrlInfo {
  name: string;
  href: string;
}
