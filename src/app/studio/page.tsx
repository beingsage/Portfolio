import type { Metadata } from "next";
import Studio from "@/components/studio/Studio";
import { isConfigured, isOwner } from "@/lib/owner";

export const metadata: Metadata = {
  title: "Owner studio",
  robots: { index: false, follow: false },
};

export default async function StudioPage() {
  const authenticated = await isOwner().catch(() => false);
  return <Studio authenticated={authenticated} configured={isConfigured()} />;
}
