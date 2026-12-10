"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { useQueryClient } from "@tanstack/react-query";
import { resolveProfilePicture } from "@/shared/lib/imageHelpers";
import { getNormalizedLinks } from "@/shared/lib/socialLinks";
import { useAuthPrompt } from "@/shared/components/AuthPromptProvider";

export default function ProfileHeader({
  profile,
  user,
  isOwnProfile,
  followStatus = "not_following",
  isFollowPending = false,
  isBannerPending = false,
  onToggleFollow,
  onEditClick,
  onUploadBanner,
}) {
  const queryClient = useQueryClient();
  const fileInputRef = useRef(null);
  const { requireAuth } = useAuthPrompt();

  const handleMessageClick = (e) => {
    if (!requireAuth("message developers")) {
      e.preventDefault();
      return;
    }
    if (user?._id) {
      queryClient.setQueryData(["publicProfile", String(user._id)], {
        user: {
          _id: user._id,
          name: user.name,
          username: user.username,
          profilePicture: user.profilePicture,
        },
        profile: profile,
      });
    }
  };

  const handleBannerChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      onUploadBanner(file);
    }
  };

  const normalizedLinks = getNormalizedLinks(profile?.socialLinks);
  const websiteLink =
    normalizedLinks.find(
      (l) => l.platform === "portfolio" || l.platform === "custom"
    ) || normalizedLinks[0];

  const hasBanner = Boolean(profile?.bannerPicture);

  return (
    <div className="relative rounded-3xl bg-zinc-950/60 border border-zinc-800/80 shadow-2xl backdrop-blur-md overflow-hidden mb-6">
      {/* Hidden Banner Upload Input for Owner */}
      {isOwnProfile && (
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleBannerChange}
          disabled={isBannerPending}
        />
      )}

      {/* ── Breadcrumb Navigation ── */}
      <div className="flex items-center justify-between px-5 sm:px-8 py-3.5 border-b border-zinc-900/90 text-xs font-semibold text-zinc-400 bg-zinc-950/40">
        <div className="flex items-center gap-2">
          <Link
            href="/feed"
            className="hover:text-emerald-400 transition-colors flex items-center gap-1.5"
          >
            <i className="fa-solid fa-compass text-[11px] text-zinc-400" />
            <span>Community</span>
          </Link>
          <span className="text-zinc-700">/</span>
          <span className="text-zinc-300 font-bold">
            @{user?.username || "developer"}
          </span>
        </div>

        {/* Change Banner button (compact header breadcrumb action) */}
        {isOwnProfile && (
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={isBannerPending}
            className="flex items-center gap-1.5 text-[11px] font-bold text-zinc-400 hover:text-zinc-200 transition-colors cursor-pointer disabled:opacity-50"
          >
            <i className="fa-solid fa-camera text-xs text-zinc-400" />
            <span>{isBannerPending ? "Uploading..." : hasBanner ? "Change Cover" : "Add Cover"}</span>
          </button>
        )}
      </div>

      {/* ── Banner Section (Conditional) ── */}
      {hasBanner ? (
        <div className="h-36 sm:h-48 md:h-56 w-full relative group/banner border-b border-zinc-850 bg-zinc-950 overflow-hidden">
          <img
            src={profile.bannerPicture}
            alt="Profile Banner"
            className="w-full h-full object-cover transition-transform duration-700 group-hover/banner:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent" />

          {isOwnProfile && (
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={isBannerPending}
              className="absolute right-4 top-4 z-20 flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-zinc-950/80 hover:bg-zinc-900 text-zinc-200 hover:text-white cursor-pointer transition-all border border-zinc-800 shadow-xl backdrop-blur-md opacity-0 group-hover/banner:opacity-100"
            >
              <i className="fa-solid fa-camera" />
              {isBannerPending ? "Uploading..." : "Change Cover"}
            </button>
          )}
        </div>
      ) : (
        /* Subtle ambient gradient bar when no custom banner exists */
        <div className="h-14 sm:h-18 w-full bg-gradient-to-r from-emerald-950/30 via-zinc-900/60 to-zinc-950/80 relative overflow-hidden border-b border-zinc-900">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,rgba(16,185,129,0.12),transparent_70%)]" />
        </div>
      )}

      {/* ── Profile Identity Section ── */}
      <div className={`relative z-10 px-5 sm:px-8 pb-7 ${hasBanner ? "-mt-14 sm:-mt-18" : "-mt-8 sm:-mt-10"}`}>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5">
          {/* Avatar + Main Identity */}
          <div className="flex flex-col sm:flex-row sm:items-end gap-4 sm:gap-5">
            {/* Avatar with Glow Ring */}
            <div className="relative group shrink-0 w-24 h-24 sm:w-32 sm:h-32">
              <div className="w-full h-full rounded-3xl ring-4 ring-zinc-950 bg-zinc-900 overflow-hidden shadow-2xl relative border border-zinc-800/80">
                {user?.profilePicture ? (
                  <img
                    src={resolveProfilePicture(user.profilePicture)}
                    alt={user.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-zinc-800 via-zinc-900 to-zinc-950 flex items-center justify-center">
                    <i className="fa-solid fa-code text-2xl text-emerald-500/60" />
                  </div>
                )}
              </div>
              {/* Online / Active Indicator Dot */}
              <div className="absolute bottom-1 right-1 w-4 h-4 rounded-full bg-emerald-500 ring-2 ring-zinc-950 shadow-[0_0_8px_rgba(16,185,129,0.7)]" />
            </div>

            {/* Names & Headline */}
            <div className="space-y-1">
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-2xl sm:text-3xl font-black text-zinc-100 tracking-tight">
                  {user?.name}
                </h1>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  <i className="fa-solid fa-code text-[9px]" /> Dev
                </span>
              </div>

              <p className="text-xs sm:text-sm font-semibold text-zinc-400">
                @{user?.username}
              </p>

              <p className="text-sm font-bold text-emerald-400/90 pt-0.5">
                {profile?.headline || profile?.currentPosition || "Software Engineer & Builder"}
              </p>
            </div>
          </div>

          {/* Action Buttons (Edit Profile / Follow / Message) */}
          <div className="flex items-center gap-2.5 self-start sm:self-end shrink-0">
            {isOwnProfile ? (
              <button
                type="button"
                onClick={onEditClick}
                className="px-5 py-2.5 rounded-2xl text-xs font-bold bg-zinc-900 hover:bg-zinc-850 text-zinc-200 hover:text-white transition-all flex items-center gap-2 border border-zinc-750/70 shadow-lg hover:border-zinc-700 cursor-pointer"
              >
                <i className="fa-solid fa-pen-to-square text-emerald-400" />
                <span>Edit Profile</span>
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => {
                    if (!requireAuth("follow developers")) return;
                    onToggleFollow();
                  }}
                  disabled={isFollowPending}
                  className={`px-5 py-2.5 rounded-2xl text-xs font-bold transition-all shadow-lg cursor-pointer flex items-center gap-2 disabled:opacity-60 ${
                    followStatus === "following"
                      ? "bg-zinc-900 text-zinc-300 hover:bg-zinc-850 border border-zinc-750"
                      : followStatus === "follow_back"
                      ? "bg-emerald-500 text-zinc-950 hover:bg-emerald-400 shadow-[0_0_16px_rgba(16,185,129,0.3)] font-black"
                      : "bg-emerald-500 text-zinc-950 hover:bg-emerald-400 shadow-[0_0_16px_rgba(16,185,129,0.25)] font-black"
                  }`}
                >
                  {isFollowPending ? (
                    <i className="fa-solid fa-circle-notch fa-spin text-xs" />
                  ) : followStatus === "following" ? (
                    <>
                      <i className="fa-solid fa-user-check" />
                      <span>Following</span>
                    </>
                  ) : followStatus === "follow_back" ? (
                    <>
                      <i className="fa-solid fa-user-plus" />
                      <span>Follow Back</span>
                    </>
                  ) : (
                    <>
                      <i className="fa-solid fa-plus" />
                      <span>Follow</span>
                    </>
                  )}
                </button>

                <Link
                  href={`/messages?peer=${user?._id}`}
                  onClick={handleMessageClick}
                  className="px-4 py-2.5 rounded-2xl text-xs font-bold border border-zinc-800 text-zinc-300 hover:text-zinc-100 hover:bg-zinc-900 transition-all flex items-center gap-2 shadow-md"
                >
                  <i className="fa-regular fa-comment-dots text-emerald-400" />
                  <span className="hidden sm:inline">Message</span>
                </Link>
              </>
            )}
          </div>
        </div>

        {/* Bio Block */}
        {profile?.bio && (
          <p className="text-sm text-zinc-300/90 leading-relaxed max-w-3xl mt-4 whitespace-pre-wrap select-text font-normal">
            {profile.bio}
          </p>
        )}

        {/* Location & Website Meta Chips */}
        <div className="flex flex-wrap items-center gap-4 mt-4 pt-3 border-t border-zinc-900 text-xs font-semibold text-zinc-400">
          {profile?.location && (
            <span className="flex items-center gap-1.5 text-zinc-400">
              <i className="fa-solid fa-location-dot text-emerald-500/80" />
              <span>{profile.location}</span>
            </span>
          )}

          {websiteLink && (
            <a
              href={websiteLink.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-zinc-400 hover:text-emerald-400 transition-colors"
            >
              <i className="fa-solid fa-globe text-emerald-500/80" />
              <span>Website</span>
              <i className="fa-solid fa-arrow-up-right-from-square text-[9px] text-zinc-400" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
