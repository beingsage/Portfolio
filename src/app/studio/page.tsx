import type { Metadata } from "next";
import StudioEntryGate from "@/components/studio/StudioEntryGate";
import { isConfigured, isOwner } from "@/lib/owner";

export const metadata: Metadata = {
  title: "Owner studio",
  robots: { index: false, follow: false },
};

export default async function StudioPage() {
  const authenticated = await isOwner().catch(() => false);
  return <StudioEntryGate authenticated={authenticated} configured={isConfigured()} />;
}
