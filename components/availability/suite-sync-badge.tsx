"use client";

import { RefreshCw } from "lucide-react";
import { OTA_PLATFORM_LABELS } from "@/data/data";
import { PROPERTY_TIMEZONE } from "@/lib/availability-date";
import type { SuiteSyncBadgeProps } from "@/types/availability";

const syncedAtFormatter = new Intl.DateTimeFormat("en-US", {
  timeZone: PROPERTY_TIMEZONE,
  month: "short",
  day: "numeric",
  hour: "numeric",
  minute: "2-digit",
});

function getSyncLabel(syncStatus: SuiteSyncBadgeProps["syncStatus"]): string {
  if (syncStatus === "ok") {
    return `${OTA_PLATFORM_LABELS.airbnb} + ${OTA_PLATFORM_LABELS.booking} Live`;
  }
  if (syncStatus === "partial") return "1 of 2 feeds live";
  return "Feed reconnecting";
}

function formatSyncedAt(lastSyncedAt: string): string {
  const syncedAt = new Date(lastSyncedAt);
  if (Number.isNaN(syncedAt.getTime())) return "Recently synced";
  return syncedAtFormatter.format(syncedAt);
}

export default function SuiteSyncBadge({
  syncStatus,
  sources,
  lastSyncedAt,
}: SuiteSyncBadgeProps) {
  const label =
    syncStatus === "partial"
      ? `${
          sources.airbnb
            ? OTA_PLATFORM_LABELS.airbnb
            : OTA_PLATFORM_LABELS.booking
        } Live`
      : getSyncLabel(syncStatus);

  return (
    <div className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-(--border-hairline) bg-(--bg-surface) px-3 py-1 font-mono text-[10px] text-(--text-secondary)">
      <RefreshCw className="size-3 shrink-0 text-(--accent-botanical)" />
      <span className="min-w-0 truncate">{label}</span>
      <span className="shrink-0 text-(--text-muted)">· {formatSyncedAt(lastSyncedAt)}</span>
    </div>
  );
}
