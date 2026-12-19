"use client";

import { useState } from "react";

interface Props {
  gif: string;
  mp4: string;
  label: string;
}

/** 움직이는 GIF 미리보기를 보여 주다가 누르면 같은 내용의 mp4를 소리와 함께 재생한다. */
export function GifVideo({ gif, mp4, label }: Props) {
  const [playing, setPlaying] = useState(false);
  if (playing) {
    return (
      <video className="aspect-video w-full bg-muted object-cover" controls autoPlay playsInline aria-label={label}>
        <source src={mp4} type="video/mp4" />
      </video>
    );
  }
  return (
    <button type="button" onClick={() => setPlaying(true)} className="relative block w-full" aria-label={`${label} 재생`}>
      <img src={gif} alt={label} width={960} height={540} loading="lazy" className="aspect-video w-full object-cover" />
      <span className="absolute bottom-3 right-3 rounded-full bg-black/60 px-3 py-1 text-xs font-semibold text-white">눌러서 소리와 함께 재생</span>
    </button>
  );
}
