import type { Visual } from "@web/components/viz";

import type { Metric } from "@web/components/ui/metrics";

export interface ProjectInfo {
  keyword?: string;
  metrics?: Metric[];
  title: string;
  urlList?: UrlInfo[];
  /** 제목 옆 기간·버전 표기 */
  period?: string;
  /** 무엇인지 한두 문장 */
  summary: string;
  /** 주요 기능 */
  points: string[];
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
