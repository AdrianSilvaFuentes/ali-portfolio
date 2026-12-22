"use client";

import { Button } from "@adriansilvafuentes/ui";
import { IconPlayerPause, IconPlayerPlay } from "@tabler/icons-react";
import { useEffect, useRef, useState } from "react";
import type { CaseVideo as CaseVideoData } from "@/content/pt";

/**
 * Um vídeo de caso, em <video> nativo (mais leve que GIF e com a cor certa). Toca sozinho, sem
 * som e em loop; com "reduzir movimento" ligado, fica parado no poster até a pessoa apertar
 * play. O botão de pausar existe sempre, porque o movimento dura mais de 5 segundos (WCAG 2.2.2).
 */
export function CaseVideo({
  video,
  labels,
}: {
  video: CaseVideoData;
  labels: { play: string; pause: string };
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    // O iPhone só deixa tocar sozinho um vídeo sem som: garante o "muted" antes do play.
    element.muted = true;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    element.play().catch(() => setPlaying(false));
  }, []);

  function toggle() {
    const element = ref.current;
    if (!element) return;
    if (element.paused) element.play().catch(() => setPlaying(false));
    else element.pause();
  }

  return (
    <div className="flex w-full max-w-lg flex-col items-start gap-3">
      <video
        ref={ref}
        src={video.src}
        poster={video.poster}
        width={video.width}
        height={video.height}
        aria-label={video.alt}
        muted
        loop
        playsInline
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="h-auto w-full rounded-md border border-subtle"
      />
      <Button
        size="sm"
        variant="secondary"
        aria-label={playing ? labels.pause : labels.play}
        onClick={toggle}
        className="w-8 px-0"
        iconLeft={playing ? <IconPlayerPause /> : <IconPlayerPlay />}
      />
    </div>
  );
}
