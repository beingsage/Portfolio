"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { openProfileViewer, type ProfilePlatform } from "@/lib/profile-viewer";

type ActivityProfileHeadingProps = {
  id: string;
  platform: string;
  eyebrow: string;
  icon: ReactNode;
  profileUrl: string;
  profileLabel: string;
  profilePlatform: ProfilePlatform;
  description?: string;
}

export default function ActivityProfileHeading({
  id,
  platform,
  eyebrow,
  icon,
  profileUrl,
  profileLabel,
  profilePlatform,
  description,
}: ActivityProfileHeadingProps) {
  const openProfile = () => openProfileViewer({ platform: profilePlatform, url: profileUrl });

  return (
    <header className="mb-8 flex flex-col justify-between gap-6 border-b border-blue-ink/15 pb-6 sm:mb-10 md:flex-row md:items-end">
      <div className="flex min-w-0 items-center gap-4 sm:gap-6">
        <motion.span
          initial={{ opacity: 0, scale: 0.78, rotate: -8 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative grid size-14 shrink-0 place-items-center rounded-2xl border border-blue-line bg-paper text-blue-ink shadow-[0_8px_24px_rgba(131,185,208,0.16)] sm:size-16"
          aria-hidden="true"
        >
          <span className="absolute inset-0 rounded-2xl border border-[#83B9D0]/45 animate-ping [animation-duration:2.8s]" />
          <motion.span
            animate={{ y: [0, -3, 0], rotate: [0, -4, 4, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          >
            {icon}
          </motion.span>
          <span className="absolute -right-1 -top-1 size-3 rounded-full border-2 border-ice bg-emerald-500" />
        </motion.span>

        <div className="min-w-0 overflow-hidden">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-blue-muted sm:text-xs">{eyebrow}</p>
          <h2 id={id} className="mt-1 font-dm-serif text-4xl leading-[0.96] tracking-tight text-blue-ink sm:text-6xl md:text-7xl">
            <motion.span
              initial={{ x: -28, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="block"
            >
              {platform}
            </motion.span>
            <motion.span
              initial={{ y: -18, opacity: 0, filter: "blur(6px)" }}
              whileInView={{ y: 0, opacity: 1, filter: "blur(0px)" }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="block italic font-normal text-[#4A7D94] drop-shadow-[0_2px_15px_rgba(74,125,148,0.3)]"
            >
              Activity
            </motion.span>
          </h2>
          {description && <p className="mt-2 max-w-2xl text-sm leading-6 text-blue-copy">{description}</p>}
        </div>
      </div>

      <motion.button
        type="button"
        onClick={openProfile}
        initial={{ y: 15, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.35, delay: 0.2 }}
        whileHover={{ scale: 1.03, y: -2 }}
        whileTap={{ scale: 0.98 }}
        className="inline-flex shrink-0 items-center gap-2.5 self-start rounded-full border border-blue-ink/15 bg-[#172B3A] px-5 py-3 text-sm font-medium text-white shadow-[0_4px_16px_rgba(23,43,58,0.18)] transition hover:border-[#83B9D0] hover:shadow-[0_8px_24px_rgba(131,185,208,0.3)] md:self-auto"
      >
        {profileLabel}
        <ArrowUpRight size={14} className="text-[#83B9D0]" aria-hidden="true" />
      </motion.button>
    </header>
  );
}
