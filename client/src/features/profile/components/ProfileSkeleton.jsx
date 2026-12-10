import React from "react";

export default function ProfileSkeleton() {
  return (
    <div
      className="min-h-screen animate-pulse pb-24 pt-4 md:pt-8"
      style={{ background: "var(--bg)" }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6">
        {/* Header Card Skeleton */}
        <div className="rounded-3xl bg-zinc-950/60 border border-zinc-800/80 overflow-hidden">
          <div className="h-10 bg-zinc-900/60 border-b border-zinc-850" />
          <div className="h-40 sm:h-48 bg-zinc-900/40" />
          <div className="px-6 pb-6 -mt-12 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
            <div className="flex items-end gap-4">
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl bg-zinc-800 ring-4 ring-zinc-950" />
              <div className="space-y-2 pb-1">
                <div className="h-6 w-48 bg-zinc-800 rounded-xl" />
                <div className="h-4 w-28 bg-zinc-850 rounded-lg" />
              </div>
            </div>
            <div className="h-10 w-28 bg-zinc-800 rounded-2xl" />
          </div>
        </div>

        {/* 4-Stat Signal Skeleton */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="h-20 rounded-2xl bg-zinc-950/60 border border-zinc-800/80 flex flex-col items-center justify-center gap-2"
            >
              <div className="h-6 w-12 bg-zinc-800 rounded-lg" />
              <div className="h-3 w-16 bg-zinc-850 rounded" />
            </div>
          ))}
        </div>

        {/* Tabs Skeleton */}
        <div className="h-12 w-full sm:w-80 rounded-2xl bg-zinc-950/60 border border-zinc-800/80" />

        {/* Bento Grid Skeleton */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            <div className="h-64 rounded-3xl bg-zinc-950/60 border border-zinc-800/80" />
            <div className="h-64 rounded-3xl bg-zinc-950/60 border border-zinc-800/80" />
          </div>
          <div className="space-y-4">
            <div className="h-52 rounded-3xl bg-zinc-950/60 border border-zinc-800/80" />
            <div className="h-44 rounded-3xl bg-zinc-950/60 border border-zinc-800/80" />
          </div>
        </div>
      </div>
    </div>
  );
}
