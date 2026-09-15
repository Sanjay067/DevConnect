import React from "react";
import Link from "next/link";
import { useQueryClient } from "@tanstack/react-query";
import { resolveProfilePicture } from "@/shared/lib/imageHelpers";
import { getNormalizedLinks } from "@/shared/lib/socialLinks";

export default function ProfileHeader({
  profile,
  user,
  posts,
  isOwnProfile,
  followStatus = "not_following",
  isFollowPending = false,
  isBannerPending,
  onToggleFollow,
  onEditClick,
  onUploadBanner,
  onProjectsClick,
  onFollowersClick,
  onFollowingClick,
}) {
  const queryClient = useQueryClient();

  const handleMessageClick = () => {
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

  const websiteLink = getNormalizedLinks(profile?.socialLinks).find(
    (l) => l.platform === "portfolio" || l.platform === "custom"
  ) || getNormalizedLinks(profile?.socialLinks)[0];

  return (
    <div className="bg-zinc-950/50 rounded-2xl border border-zinc-800/80 shadow-xl overflow-hidden mb-8 backdrop-blur-sm">
      {/* Cover Banner */}
      <div className="h-28 sm:h-36 md:h-48 w-full relative group/banner border-b border-zinc-800 bg-zinc-950">
        {profile?.bannerPicture ? (
          <img src={profile.bannerPicture} alt="Profile Banner" className="w-full h-full object-cover" />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/50 via-zinc-900 to-zinc-950">
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-emerald-500 via-transparent to-transparent"></div>
          </div>
        )}
        
        {/* Change Banner overlay for owner */}
        {isOwnProfile && (
          <label className="absolute right-3 top-3 z-20 flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[10px] font-bold bg-zinc-950/80 hover:bg-zinc-900 text-zinc-300 hover:text-zinc-100 cursor-pointer transition-all border border-zinc-800 opacity-0 group-hover/banner:opacity-100 backdrop-blur-sm shadow-md">
            <i className="fa-solid fa-camera" aria-hidden="true"></i>
            {isBannerPending ? "Uploading..." : "Change Banner"}
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleBannerChange}
              disabled={isBannerPending}
            />
          </label>
        )}
      </div>

      {/* Profile Identity and Bio */}
      <div className="relative z-10 px-4 sm:px-6 pb-6">

        {/* Avatar floats over banner; buttons sit beside it on mobile */}
        <div className="flex items-end justify-between -mt-12 sm:-mt-16 mb-4">
          {/* Avatar */}
          <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full border-4 border-zinc-950 bg-zinc-800 overflow-hidden shadow-2xl shrink-0">
            {user?.profilePicture ? (
              <img src={resolveProfilePicture(user.profilePicture)} alt={user.name} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-zinc-700 to-zinc-800" />
            )}
          </div>

          {/* Action Buttons — right of avatar */}
          <div className="flex items-center gap-2 pb-1">
            {isOwnProfile ? (
              <button
                type="button"
                onClick={onEditClick}
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-zinc-800 hover:bg-zinc-700 text-zinc-200 hover:text-white transition-all flex items-center gap-1.5 border border-zinc-700/60 shadow-sm cursor-pointer active:scale-[0.98]"
              >
                <i className="fa-solid fa-pen-to-square" aria-hidden="true"></i>
                <span className="hidden sm:inline">Edit Profile</span>
                <span className="sm:hidden">Edit</span>
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={onToggleFollow}
                  disabled={isFollowPending}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-sm cursor-pointer disabled:opacity-60 active:scale-[0.98] ${
                    followStatus === "following" 
                      ? "bg-zinc-800 text-zinc-300 hover:bg-zinc-700 border border-zinc-700/60 font-semibold"
                      : followStatus === "follow_back"
                      ? "bg-emerald-500 text-white hover:bg-emerald-600 border border-emerald-400/30 shadow-sm"
                      : "bg-emerald-500 text-white hover:bg-emerald-600 border border-emerald-400/30 shadow-sm"
                  }`}
                >
                  {isFollowPending ? (
                    <i className="fa-solid fa-circle-notch fa-spin text-xs" />
                  ) : followStatus === "following" ? (
                    <><i className="fa-solid fa-user-check mr-1" aria-hidden="true"></i>Following</>
                  ) : followStatus === "follow_back" ? (
                    <><i className="fa-solid fa-user-plus mr-1" aria-hidden="true"></i>Follow Back</>
                  ) : (
                    <><i className="fa-solid fa-plus mr-1" aria-hidden="true"></i>Follow</>
                  )}
                </button>
                <Link 
                  href={`/messages?peer=${user?._id}`}
                  onClick={handleMessageClick}
                  className="px-4 py-2 rounded-xl text-xs font-bold border border-zinc-800 text-zinc-300 hover:text-zinc-100 hover:bg-zinc-900 transition-all flex items-center gap-1.5 shadow-md"
                >
                  <i className="fa-regular fa-comment-dots" aria-hidden="true"></i>
                  <span className="hidden sm:inline">Message</span>
                </Link>
              </>
            )}
          </div>
        </div>

        {/* Meta and Description Info */}
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-zinc-100 tracking-tight">
            {user?.name}
          </h1>
          <p className="text-xs text-zinc-500 font-semibold mt-0.5">@{user?.username}</p>
          <p className="text-sm font-bold text-emerald-400 mt-1.5">{profile?.headline || "Developer"}</p>
          
          {/* Short Bio Block */}
          {profile?.bio && (
            <p className="text-sm text-zinc-400 leading-relaxed max-w-2xl mt-3 whitespace-pre-wrap select-text">
              {profile.bio}
            </p>
          )}

          {/* Location / Meta row */}
          <div className="flex flex-wrap items-center gap-3 mt-3 text-xs text-zinc-500 font-semibold">
            {profile?.location && (
              <span className="flex items-center gap-1.5">
                <i className="fa-solid fa-location-dot text-zinc-650" aria-hidden="true"></i> {profile.location}
              </span>
            )}
            {websiteLink && (
              <a href={websiteLink.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-emerald-400 transition-colors">
                <i className="fa-solid fa-globe text-zinc-650" aria-hidden="true"></i> Website
              </a>
            )}
          </div>

          {/* Stats — flex with equal spacing, no overflow */}
          <div className="flex items-center mt-5 pt-4 border-t border-zinc-900 gap-1 sm:gap-2">
            <button
              type="button"
              onClick={onProjectsClick}
              className="flex-1 text-center hover:bg-zinc-900/40 py-2.5 rounded-xl cursor-pointer transition-all outline-none border border-transparent hover:border-zinc-800/40 group"
            >
              <div className="text-sm font-extrabold text-zinc-100 group-hover:text-emerald-400 transition-colors">{posts?.length || 0}</div>
              <div className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-zinc-500 group-hover:text-zinc-350 transition-colors mt-0.5">Projects</div>
            </button>
            <div className="w-px h-8 bg-zinc-850 self-center" />
            <div className="flex-1 text-center py-2.5 rounded-xl transition-all outline-none border border-transparent group">
              <div className="text-sm font-extrabold text-amber-400 flex items-center justify-center gap-1">
                <i className="fa-solid fa-star text-xs text-amber-400" />
                {profile?.totalScore || 0}
              </div>
              <div className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-zinc-500 mt-0.5">Total Points</div>
            </div>
            <div className="w-px h-8 bg-zinc-850 self-center" />
            <button
              type="button"
              onClick={onFollowersClick}
              className="flex-1 text-center hover:bg-zinc-900/40 py-2.5 rounded-xl cursor-pointer transition-all outline-none border border-transparent hover:border-zinc-800/40 group"
            >
              <div className="text-sm font-extrabold text-zinc-100 group-hover:text-emerald-400 transition-colors">{profile?.followersCount || 0}</div>
              <div className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-zinc-500 group-hover:text-zinc-350 transition-colors mt-0.5">Followers</div>
            </button>
            <div className="w-px h-8 bg-zinc-850 self-center" />
            <button
              type="button"
              onClick={onFollowingClick}
              className="flex-1 text-center hover:bg-zinc-900/40 py-2.5 rounded-xl cursor-pointer transition-all outline-none border border-transparent hover:border-zinc-800/40 group"
            >
              <div className="text-sm font-extrabold text-zinc-100 group-hover:text-emerald-400 transition-colors">{profile?.followingCount || 0}</div>
              <div className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-zinc-500 group-hover:text-zinc-350 transition-colors mt-0.5">Following</div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
