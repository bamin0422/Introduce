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
  techStack: string;
  /** 제목 옆 3D 아이콘 (public/images/icons/<icon>.webp) */
  icon?: string;
  image?: string;
  imageAlt?: string;
}

export interface UrlInfo {
  name: string;
  href: string;
}
