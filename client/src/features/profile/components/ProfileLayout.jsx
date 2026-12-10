"use client";

import { useState, useMemo } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { useProfile, useUserPosts } from "@/features/profile/hooks/useProfile";
import { useProfileUploads } from "@/features/profile/hooks/useProfileUploads";
import { useFollowSystem } from "@/shared/hooks/useFollowSystem";
import { deletePost, toggleFeaturePost } from "@/services/postService";

import ProfileHeader from "./ProfileHeader";
import ProfileSignal from "./ProfileSignal";
import ProfileSidebar from "./ProfileSidebar";
import FeaturedProjects from "./FeaturedProjects";
import AllShowcases from "./AllShowcases";
import EditProfileModal from "./EditProfileModal";
import ProfileSkeleton from "./ProfileSkeleton";
import FollowListModal from "./FollowListModal";

export default function ProfileLayout({ userId, isOwnProfile }) {
  const queryClient = useQueryClient();

  // 1. Tab state
  const [activeTab, setActiveTab] = useState("overview"); // "overview" | "projects" | "stack"

  // 2. Fetch Profile and Posts
  const { data: profileWrapper, isLoading: profileLoading } = useProfile(userId);
  const { data: posts, isLoading: postsLoading } = useUserPosts(userId);

  const profile = profileWrapper?.profile || profileWrapper;
  const user = profile?.userId || profileWrapper?.user;

  // 3. Centralized Follow System Hook
  const {
    getFollowStatus,
    toggleFollow: systemToggleFollow,
    isPending: isFollowPending,
    activeTargetId,
  } = useFollowSystem();
  const followStatus = getFollowStatus(userId);
  const isThisUserPending =
    isFollowPending && String(activeTargetId) === String(userId);

  const { uploadBanner, isBannerPending } = useProfileUploads(userId);

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [followModalType, setFollowModalType] = useState(null); // 'followers' | 'following' | null

  const deleteMutation = useMutation({
    mutationFn: deletePost,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["feed"] });
      queryClient.invalidateQueries({ queryKey: ["userPosts", userId] });
      queryClient.invalidateQueries({ queryKey: ["profile", userId] });
    },
  });

  const featureMutation = useMutation({
    mutationFn: toggleFeaturePost,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["feed"] });
      queryClient.invalidateQueries({ queryKey: ["userPosts", userId] });
      queryClient.invalidateQueries({ queryKey: ["profile", userId] });
    },
  });

  // 4. Dynamic lists computations
  const featuredProjects = useMemo(() => {
    if (!posts || posts.length === 0) return [];
    return posts.filter((p) => p.isFeatured === true);
  }, [posts]);

  const feedProjects = useMemo(() => {
    return posts || [];
  }, [posts]);

  if (profileLoading) return <ProfileSkeleton />;

  if (!user) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center text-zinc-500">
        <i
          className="fa-solid fa-user-xmark text-4xl mb-3 text-zinc-700"
          aria-hidden="true"
        />
        <p className="text-sm font-semibold">User not found</p>
      </div>
    );
  }

  const postsCount = posts?.length || 0;
  const developerRating = profile?.developerRating || 0;
  const totalScore = profile?.totalScore || 0;
  const followersCount = profile?.followersCount || 0;
  const followingCount = profile?.followingCount || 0;

  return (
    <div
      className="min-h-screen pb-24 pt-4 md:pt-8"
      style={{ background: "var(--bg)" }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6">
        {/* ── 1. Profile Identity Header ── */}
        <ProfileHeader
          profile={profile}
          user={user}
          isOwnProfile={isOwnProfile}
          followStatus={followStatus}
          isFollowPending={isThisUserPending}
          isBannerPending={isBannerPending}
          onToggleFollow={() => systemToggleFollow(userId)}
          onEditClick={() => setIsEditModalOpen(true)}
          onUploadBanner={uploadBanner}
        />

        {/* ── 2. Bento Stats Signal (Projects, Rating, Followers, Following) ── */}
        <ProfileSignal
          postsCount={postsCount}
          developerRating={developerRating}
          totalScore={totalScore}
          followersCount={followersCount}
          followingCount={followingCount}
          onProjectsClick={() => setActiveTab("projects")}
          onFollowersClick={() => setFollowModalType("followers")}
          onFollowingClick={() => setFollowModalType("following")}
        />

        {/* ── 3. Profile Navigation Tabs ── */}
        <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-zinc-950/60 border border-zinc-800/80 backdrop-blur-md">
          <button
            type="button"
            onClick={() => setActiveTab("overview")}
            className={`flex-1 sm:flex-initial flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeTab === "overview"
                ? "bg-zinc-800/90 text-white shadow-sm border border-zinc-700/60"
                : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/40"
            }`}
          >
            <i className="fa-solid fa-table-cells-large text-emerald-400" />
            <span>Overview</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("projects")}
            className={`flex-1 sm:flex-initial flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeTab === "projects"
                ? "bg-zinc-800/90 text-white shadow-sm border border-zinc-700/60"
                : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/40"
            }`}
          >
            <i className="fa-solid fa-laptop-code text-emerald-400" />
            <span>Projects</span>
            <span className="ml-0.5 px-2 py-0.5 rounded-full text-[10px] bg-zinc-900 border border-zinc-800 text-zinc-300">
              {postsCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("stack")}
            className={`flex-1 sm:flex-initial flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeTab === "stack"
                ? "bg-zinc-800/90 text-white shadow-sm border border-zinc-700/60"
                : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/40"
            }`}
          >
            <i className="fa-solid fa-layer-group text-emerald-400" />
            <span>Stack & Experience</span>
            {profile?.skills && profile.skills.length > 0 && (
              <span className="ml-0.5 px-2 py-0.5 rounded-full text-[10px] bg-zinc-900 border border-zinc-800 text-zinc-300">
                {profile.skills.length}
              </span>
            )}
          </button>
        </div>

        {/* ── 4. Tab Content Panels ── */}
        {activeTab === "overview" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            {/* Main Column: Featured + Showcases */}
            <div className="lg:col-span-2 space-y-8 order-2 lg:order-1">
              <FeaturedProjects
                featuredProjects={featuredProjects}
                isOwnProfile={isOwnProfile}
                postsLoading={postsLoading}
                isDeletePending={deleteMutation.isPending}
                isFeaturePending={featureMutation.isPending}
                onDeletePost={(postId) => deleteMutation.mutate(postId)}
                onToggleFeaturePost={(postId) =>
                  featureMutation.mutate(postId)
                }
              />

              <AllShowcases
                feedProjects={feedProjects}
                featuredProjects={featuredProjects}
                isOwnProfile={isOwnProfile}
                postsLoading={postsLoading}
              />
            </div>

            {/* Sidebar Column: Professional Info, Skills, Experience */}
            <div className="order-1 lg:order-2 w-full lg:sticky lg:top-24">
              <ProfileSidebar profile={profile} user={user} />
            </div>
          </div>
        )}

        {activeTab === "projects" && (
          <div className="space-y-8">
            <FeaturedProjects
              featuredProjects={featuredProjects}
              isOwnProfile={isOwnProfile}
              postsLoading={postsLoading}
              isDeletePending={deleteMutation.isPending}
              isFeaturePending={featureMutation.isPending}
              onDeletePost={(postId) => deleteMutation.mutate(postId)}
              onToggleFeaturePost={(postId) => featureMutation.mutate(postId)}
            />

            <AllShowcases
              feedProjects={feedProjects}
              featuredProjects={featuredProjects}
              isOwnProfile={isOwnProfile}
              postsLoading={postsLoading}
            />
          </div>
        )}

        {activeTab === "stack" && (
          <div className="max-w-3xl mx-auto">
            <ProfileSidebar profile={profile} user={user} />
          </div>
        )}
      </div>

      {/* ── Modals ── */}
      <EditProfileModal
        key={`${isEditModalOpen}-${profile?._id || "profile"}`}
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        initialData={profile}
        userId={userId}
      />

      <FollowListModal
        isOpen={Boolean(followModalType)}
        onClose={() => setFollowModalType(null)}
        userId={userId}
        type={followModalType}
      />
    </div>
  );
}
