"use client";

import clsx from "clsx";
import { useEffect, useRef, useState } from "react";
import { ScrollWords } from "@/components/motion/ScrollWords";
import { useDocumentVisibility } from "@/hooks/useDocumentVisibility";
import styles from "./VideoPlayer.module.css";

type VideoPlayerProps = {
  title: string;
  poster?: string;
  sources?: {
    src: string;
    type: string;
  }[];
  className?: string;
};

export function VideoPlayer({
  title,
  poster = "/media/hero-poster.webp",
  sources = [
    { src: "/media/hero-loop.webm", type: "video/webm" },
    { src: "/media/hero-loop.mp4", type: "video/mp4" },
  ],
  className,
}: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const isVisible = useDocumentVisibility();

  useEffect(() => {
    if (!isVisible && videoRef.current && !videoRef.current.paused) {
      videoRef.current.pause();
    }
  }, [isVisible]);

  const handlePlay = async () => {
    const video = videoRef.current;

    if (!video) {
      return;
    }

    await video.play();
    setIsPlaying(true);

    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("melivora:event", { detail: "diagnosis_video_play" }));
    }
  };

  return (
    <div className={clsx(styles.player, className)} data-cursor="assistir">
      <video
        ref={videoRef}
        className={styles.video}
        muted
        loop
        playsInline
        preload="metadata"
        poster={poster}
        controls={isPlaying}
        aria-label={title}
      >
        {sources.map((source) => (
          <source key={source.src} src={source.src} type={source.type} />
        ))}
      </video>

      {!isPlaying && (
        <button className={styles.play} type="button" onClick={handlePlay}>
          <span>Assistir</span>
        </button>
      )}

      <ScrollWords
        className={styles.caption}
        text="Tráfego, oferta, criativo e página precisam ser lidos como sistema."
      />
    </div>
  );
}
