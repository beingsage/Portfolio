"use client";

import { Eye } from "lucide-react";
import { openPreview, type PreviewKind } from "@/lib/preview";

export default function PreviewTrigger({ kind, title, url, description, label = "Preview" }: {
  kind: PreviewKind;
  title: string;
  url: string;
  description?: string;
  label?: string;
}) {
  return (
    <button type="button" onClick={() => openPreview({ kind, title, url, description })} className="inline-flex items-center gap-2 rounded-full border border-ink/20 px-4 py-2 text-sm text-ink transition hover:border-accent hover:bg-accent-soft">
      <Eye size={14} aria-hidden="true" /> {label}
    </button>
  );
}
