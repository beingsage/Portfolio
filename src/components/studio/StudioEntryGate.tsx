"use client";

import { useEffect, useState } from "react";
import Studio from "@/components/studio/Studio";

export default function StudioEntryGate({ authenticated, configured }: { authenticated: boolean; configured: boolean }) {
  const [enteredFromTerminal, setEnteredFromTerminal] = useState(false);

  useEffect(() => {
    // This only controls how the studio page is reached; the owner key remains the authentication check.
    if (sessionStorage.getItem("portfolio-studio-terminal-entry") === "true") {
      if (authenticated) sessionStorage.removeItem("portfolio-studio-terminal-entry");
      setEnteredFromTerminal(true);
      return;
    }
    window.location.replace("/");
  }, []);

  if (!enteredFromTerminal) return null;
  return <Studio authenticated={authenticated} configured={configured} />;
}
