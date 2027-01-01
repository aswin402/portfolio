"use client";

import React, { useEffect, useState, useSyncExternalStore } from "react";
import { warmOfflineAssets } from "@/lib/offlineAssets";
import { StatusPageShell } from "./StatusPageShell";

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
    // Warm in-memory blob cache promptly on mount so even quick disconnects show full sprites
    const timerId = window.setTimeout(() => {
      void warmOfflineAssets();
    }, 150);

    const onReconnect = () => setDismissed(false);
    window.addEventListener("online", onReconnect);

    return () => {
      window.clearTimeout(timerId);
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
