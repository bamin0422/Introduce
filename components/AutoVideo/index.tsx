"use client";
import { useEffect, useRef } from "react";
import { cn } from "@web/lib/utils";

interface Props {
  src: string;
  poster: string;
  label: string;
  className?: string;
}

/** 소리 없이 반복 재생하는 짧은 모션 영상. 모션 줄이기 설정이면 poster만 보여 주고 재생 버튼을 둔다 */
export default function AutoVideo({ src, poster, label, className }: Props) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    video.muted = true;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.pause();
      video.controls = true;
      return;
    }
    video.play().catch(() => {
      /* 자동 재생이 막힌 환경에서는 poster가 그대로 남는다 */
    });
  }, [src]);

  return (
    <video
      ref={ref}
      className={cn("block aspect-video w-full bg-muted object-cover", className)}
      src={src}
      poster={poster}
      aria-label={label}
      muted
      autoPlay
      loop
      playsInline
      preload="metadata"
    />
  );
}
