import React from "react";

export default function ProfileSignal({
  postsCount = 0,
  developerRating = 0,
  totalScore = 0,
  followersCount = 0,
  followingCount = 0,
  onProjectsClick,
  onFollowersClick,
  onFollowingClick,
}) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      {/* 1. Projects / Showcases */}
      <button
        type="button"
        onClick={onProjectsClick}
        className="group relative flex flex-col items-center justify-center p-4 rounded-2xl bg-zinc-900/40 hover:bg-zinc-900/70 border border-zinc-800/80 hover:border-emerald-500/40 transition-all duration-300 text-center cursor-pointer shadow-sm overflow-hidden"
      >
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-emerald-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        <span className="text-2xl sm:text-3xl font-black text-zinc-100 group-hover:text-emerald-400 tracking-tight transition-colors">
          {postsCount}
        </span>
        <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-zinc-400 group-hover:text-zinc-200 mt-1 transition-colors flex items-center gap-1.5">
          <i className="fa-solid fa-layer-group text-xs text-emerald-500/70" aria-hidden="true" />
          Projects
        </span>
      </button>

      {/* 2. Developer Rating & Total Score */}
      <div className="group relative flex flex-col items-center justify-center p-4 rounded-2xl bg-zinc-900/40 border border-zinc-800/80 hover:border-amber-500/30 transition-all duration-300 text-center shadow-sm overflow-hidden">
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-amber-500/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        <div className="flex items-center gap-1.5">
          <i className="fa-solid fa-star text-amber-400 text-base sm:text-lg animate-pulse" aria-hidden="true" />
          <span className="text-2xl sm:text-3xl font-black text-zinc-100 tracking-tight">
            {developerRating > 0 ? developerRating : "—"}
          </span>
          <span className="text-xs font-bold text-zinc-400">/ 10</span>
        </div>
        <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-zinc-400 mt-1 flex items-center gap-1">
          <span>Dev Rating</span>
          <span className="text-zinc-400 font-semibold">({totalScore} pts)</span>
        </span>
      </div>

      {/* 3. Followers */}
      <button
        type="button"
        onClick={onFollowersClick}
        className="group relative flex flex-col items-center justify-center p-4 rounded-2xl bg-zinc-900/40 hover:bg-zinc-900/70 border border-zinc-800/80 hover:border-emerald-500/40 transition-all duration-300 text-center cursor-pointer shadow-sm overflow-hidden"
      >
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-emerald-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        <span className="text-2xl sm:text-3xl font-black text-zinc-100 group-hover:text-emerald-400 tracking-tight transition-colors">
          {followersCount}
        </span>
        <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-zinc-400 group-hover:text-zinc-200 mt-1 transition-colors flex items-center gap-1.5">
          <i className="fa-solid fa-users text-xs text-emerald-500/70" aria-hidden="true" />
          Followers
        </span>
      </button>

      {/* 4. Following */}
      <button
        type="button"
        onClick={onFollowingClick}
        className="group relative flex flex-col items-center justify-center p-4 rounded-2xl bg-zinc-900/40 hover:bg-zinc-900/70 border border-zinc-800/80 hover:border-emerald-500/40 transition-all duration-300 text-center cursor-pointer shadow-sm overflow-hidden"
      >
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-emerald-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        <span className="text-2xl sm:text-3xl font-black text-zinc-100 group-hover:text-emerald-400 tracking-tight transition-colors">
          {followingCount}
        </span>
        <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-zinc-400 group-hover:text-zinc-200 mt-1 transition-colors flex items-center gap-1.5">
          <i className="fa-solid fa-user-plus text-xs text-emerald-500/70" aria-hidden="true" />
          Following
        </span>
      </button>
    </div>
  );
}
