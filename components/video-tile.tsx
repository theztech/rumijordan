"use client";

import { Dialog, DialogContent } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export function RumiVideoTile({ className }: { className?: string }) {
  const [open, setOpen] = useState(false);
  const previewRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = previewRef.current;
    if (!video) return;
    if (open) video.pause();
    else video.play().catch(() => {});
  }, [open]);

  return (
    <>
      <motion.button
        type="button"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.7,
          ease: [0.16, 1, 0.3, 1],
          delay: 0.18,
        }}
        viewport={{ once: true, amount: 0.3 }}
        onClick={() => setOpen(true)}
        className={cn(
          "max-w-3xl mx-auto flex mt-10 md:mt-12",
          "group relative overflow-hidden rounded-2xl aspect4/3",
          "focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500",
          className
        )}
        aria-label="Play a short film from Rumi Café"
      >
        <video
          ref={previewRef}
          className="h-full w-full object-cover transition-all duration-500 group-hover:scale-[1.02]"
          src="/video/video-rumi-preview-compressed.mp4"
          muted
          loop
          autoPlay
          playsInline
        />

        <div className="pointer-events-none absolute inset-0 flex items-end justify-between bg-linear-to-t from-black/45 via-black/10 to-transparent p-4">
          <span className="text-sm font-medium text-white">
            A moving moment from Rumi
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-gray-900 shadow-sm group-hover:bg-white">
            <Play className="h-3 w-3 fill-current" />
            Play
          </span>
        </div>
      </motion.button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="md:max-w-5xl lg:max-w-7xl border-0 bg-black/90 p-0 rounded-2xl">
          <video
            className="max-h-full max-w-full rounded-2xl"
            src="/video/video-rumi-compressed.mp4"
            controls
            autoPlay
            playsInline
            preload="none"
          />
        </DialogContent>
      </Dialog>
    </>
  );
}
