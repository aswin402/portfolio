"use client";

import React, { useEffect, useState, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import { warmOfflineAssets } from "@/lib/offlineAssets";

const StatusPageShell = dynamic(
  () => import("./StatusPageShell").then((m) => m.StatusPageShell),
  { ssr: false }
);

function subscribeOnlineStatus(onStoreChange: () => void) {
  window.addEventListener("offline", onStoreChange);
  window.addEventListener("online", onStoreChange);
  return () => {
    window.removeEventListener("offline", onStoreChange);
    window.removeEventListener("online", onStoreChange);
  };
}

function getOfflineSnapshot(): boolean {
  return !window.navigator.onLine;
}

function getServerOfflineSnapshot(): boolean {
  return false;
}

/**
 * Global network-loss guardian:
 * - Pre-fetches the lightweight Japanese Flappy Crane sprites & Torii emblem into in-memory
 *   `blob:` URLs right after mount so disconnecting the network renders 100% full artwork offline.
 * - Automatically displays the Kurohi Offline + playable Tancho Flight screen when connection drops.
 * - Automatically clears when connectivity returns (or lets the user retry / dismiss).
 */
export function OfflineGuardian() {
  const isOffline = useSyncExternalStore(
    subscribeOnlineStatus,
    getOfflineSnapshot,
    getServerOfflineSnapshot
  );
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    // Defer compact blob prefetch until idle so it never competes with initial Hero paint
    let timeoutId = 0;
    let idleId = 0;
    const runWarm = () => {
      void warmOfflineAssets();
      // Pre-warm StatusPageShell & FlappyCraneGame chunks during idle so going offline stays 100% instant
      void import("./StatusPageShell");
      void import("@/components/ui/FlappyCraneGame");
    };
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (typeof w.requestIdleCallback === "function") {
      idleId = w.requestIdleCallback(runWarm, { timeout: 3000 });
    } else {
      timeoutId = window.setTimeout(runWarm, 1800);
    }

    const onReconnect = () => setDismissed(false);
    window.addEventListener("online", onReconnect);

    return () => {
      if (idleId && typeof w.cancelIdleCallback === "function") {
        w.cancelIdleCallback(idleId);
      }
      if (timeoutId) window.clearTimeout(timeoutId);
      window.removeEventListener("online", onReconnect);
    };
  }, []);

  if (!isOffline || dismissed) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Offline mode — Tancho Flight"
      className="fixed inset-0 z-[9500] overflow-y-auto bg-[var(--kurohi-bg)]"
    >
      <StatusPageShell
        variant="offline"
        onRetry={() => {
          if (window.navigator.onLine) {
            setDismissed(false);
          } else {
            window.location.reload();
          }
        }}
        onDismiss={() => setDismissed(true)}
      />
    </div>
  );
}
