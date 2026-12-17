import type { Visual } from "@web/components/viz";

export interface ProjectInfo {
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
  image?: string;
  imageAlt?: string;
  /** 카드 맨 위에 반복 재생하는 모션 영상 */
  video?: { src: string; poster: string; label: string };
  /** 상세 페이지 경로 */
  detailHref?: string;
}

export interface UrlInfo {
  name: string;
  href: string;
}
