"use client";

import Image from "next/image";
import { useState } from "react";

const VIDEO_ID = "EVap1L_cTRQ";

/** Muestra una captura y carga YouTube solo cuando el visitante pulsa reproducir. */
export function HeroVideo({ title, playLabel }: { title: string; playLabel: string }) {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return (
      <div className="relative aspect-video w-full">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?autoplay=1&rel=0&playsinline=1`}
          title={title}
          className="absolute inset-0 h-full w-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      className="group relative block aspect-video w-full cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-accent"
    >
      <Image
        src="/images/sys_reportes.webp"
        alt=""
        fill
        preload
        sizes="(max-width: 1024px) 100vw, 44rem"
        className="object-cover object-left-top"
      />
      <span className="absolute inset-0 bg-ink/35" aria-hidden />
      <span className="absolute inset-0 flex items-center justify-center">
        <span className="press inline-flex items-center gap-3 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-ink shadow-lg group-active:scale-[0.97]">
          <svg viewBox="0 0 24 24" className="h-5 w-5 fill-primary" aria-hidden>
            <path d="M8 5v14l11-7z" />
          </svg>
          {playLabel}
        </span>
      </span>
    </button>
  );
}
