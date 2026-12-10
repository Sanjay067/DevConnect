"use client";

import { useState } from "react";
import { useDispatch } from "react-redux";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateMyProfile, updateAvatar, updateUserAccount } from "@/services/userService";
import { checkAuth } from "@/store/authSlice";
import { getNormalizedLinks } from "@/shared/lib/socialLinks";
import { resolveProfilePicture } from "@/shared/lib/imageHelpers";

export default function EditProfileModal({ isOpen, onClose, initialData, userId }) {
  const dispatch = useDispatch();
  const queryClient = useQueryClient();

  const [headline, setHeadline] = useState(() => initialData?.headline || "");
  const [bio, setBio] = useState(() => initialData?.bio || "");
  const [currentPosition, setCurrentPosition] = useState(
    () => initialData?.currentPosition || ""
  );
  const [location, setLocation] = useState(() => initialData?.location || "");
  const [skills, setSkills] = useState(
    () => (initialData?.skills || []).join(", ")
  );

  // Social Links
  const [socialLinks, setSocialLinks] = useState(() =>
    getNormalizedLinks(initialData?.socialLinks)
  );

  // Work Experience
  const [pastWork, setPastWork] = useState(() => initialData?.pastWork || []);

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const saveProfileMutation = useMutation({
    mutationFn: async () => {
      const skillList = skills
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);

      // Filter out empty experience items
      const filteredPastWork = pastWork
        .map((w) => ({
          company: w.company?.trim() || "",
          position: w.position?.trim() || "",
          years: w.years?.trim() || "",
        }))
        .filter((w) => w.company || w.position || w.years);

      // Filter out empty social links
      const filteredSocialLinks = socialLinks
        .map((link) => ({
          platform: link.platform || "custom",
          url: link.url?.trim() || "",
        }))
        .filter((link) => link.url);

      await updateMyProfile({
        headline,
        bio,
        currentPosition,
        location,
        socialLinks: filteredSocialLinks,
        pastWork: filteredPastWork,
        skills: skillList,
      });

      await updateUserAccount({ skills: skillList });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["profile", userId] });
      dispatch(checkAuth());
      onClose();
    },
    onError: (err) => {
      setError(err.response?.data?.message || "Failed to update profile.");
      setMessage("");
    },
  });

  const avatarMutation = useMutation({
    mutationFn: (file) => {
      const formData = new FormData();
      formData.append("avatar", file);
      return updateAvatar(formData);
    },
    onSuccess: () => {
      setMessage("Avatar updated successfully.");
      queryClient.invalidateQueries({ queryKey: ["profile", userId] });
      dispatch(checkAuth());
    },
    onError: (err) => {
      setError(err.response?.data?.message || "Failed to upload avatar.");
    },
  });

  const handleAddExperience = () => {
    setPastWork([...pastWork, { company: "", position: "", years: "" }]);
  };

  const handleRemoveExperience = (index) => {
    setPastWork(pastWork.filter((_, idx) => idx !== index));
  };

  const handleExperienceChange = (index, field, value) => {
    const updated = pastWork.map((item, idx) => {
      if (idx === index) {
        return { ...item, [field]: value };
      }
      return item;
    });
    setPastWork(updated);
  };

  const handleAddSocialLink = () => {
    if (socialLinks.length < 6) {
      setSocialLinks([...socialLinks, { platform: "github", url: "" }]);
    }
  };

  const handleRemoveSocialLink = (index) => {
    setSocialLinks(socialLinks.filter((_, idx) => idx !== index));
  };

  const handleSocialLinkChange = (index, field, value) => {
    const updated = socialLinks.map((item, idx) => {
      if (idx === index) {
        return { ...item, [field]: value };
      }
      return item;
    });
    setSocialLinks(updated);
  };

  if (!isOpen) return null;

  const currentAvatarSrc =
    initialData?.userId?.profilePicture || initialData?.profilePicture;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-md cursor-pointer transition-opacity"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div
        className="relative bg-zinc-950/95 border border-zinc-800 rounded-3xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh] z-10 animate-in fade-in zoom-in-95 duration-200"
        style={{ backdropFilter: "blur(16px)" }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-850/80 bg-zinc-900/30">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
              <i className="fa-solid fa-pen-to-square text-xs" />
            </div>
            <div>
              <h3 className="text-sm font-extrabold text-zinc-100">
                Edit Profile
              </h3>
              <p className="text-[10px] text-zinc-500 font-semibold">
                Manage your developer identity and public portfolio
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-zinc-400 hover:text-zinc-200 w-8 h-8 rounded-xl hover:bg-zinc-900 flex items-center justify-center cursor-pointer transition-colors border border-transparent hover:border-zinc-800"
          >
            <i className="fa-solid fa-xmark text-sm" />
          </button>
        </div>

        {/* Form Body - Scrollable */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
          {message && (
            <div className="flex items-center gap-2 rounded-2xl border border-emerald-500/20 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-400 font-medium animate-in fade-in">
              <i className="fa-solid fa-circle-check" />
              <span>{message}</span>
            </div>
          )}

          {error && (
            <div className="flex items-center gap-2 rounded-2xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-xs text-red-400 font-medium animate-in fade-in">
              <i className="fa-solid fa-circle-exclamation" />
              <span>{error}</span>
            </div>
          )}

          {/* Avatar Upload Card */}
          <div className="flex flex-col sm:flex-row items-center gap-5 p-4 bg-zinc-900/40 border border-zinc-850 rounded-2xl">
            <div className="w-20 h-20 rounded-2xl ring-2 ring-zinc-800 overflow-hidden shrink-0 bg-zinc-900 shadow-md">
              {currentAvatarSrc ? (
                <img
                  src={resolveProfilePicture(currentAvatarSrc)}
                  alt="Avatar preview"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-zinc-800 to-zinc-950 flex items-center justify-center text-zinc-600">
                  <i className="fa-solid fa-user text-2xl" />
                </div>
              )}
            </div>

            <div className="space-y-1.5 text-center sm:text-left flex-1 min-w-0">
              <p className="text-xs font-bold text-zinc-200">Profile Photo</p>
              <p className="text-[10px] text-zinc-500 leading-relaxed max-w-sm">
                Square images work best (PNG or JPG). Max file size 5MB.
              </p>
              <label className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-[11px] font-bold bg-zinc-900 hover:bg-zinc-850 border border-zinc-750 text-zinc-300 hover:text-white rounded-xl cursor-pointer transition-all shadow-sm mt-1">
                <i className="fa-solid fa-camera text-xs text-emerald-400" />
                <span>{avatarMutation.isPending ? "Uploading..." : "Upload New Photo"}</span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  disabled={avatarMutation.isPending}
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) avatarMutation.mutate(file);
                  }}
                />
              </label>
            </div>
          </div>

          <div className="space-y-4">
            {/* Headline */}
            <div>
              <label className="block text-[10px] font-black uppercase tracking-wider text-zinc-400 mb-1.5">
                Headline / Professional Title
              </label>
              <input
                value={headline}
                onChange={(e) => setHeadline(e.target.value)}
                className="w-full bg-zinc-900/60 border border-zinc-800 rounded-xl px-4 py-2.5 text-xs text-zinc-100 outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/20 transition-all placeholder-zinc-600"
                placeholder="e.g. Full Stack Developer | Building Next.js Apps"
              />
            </div>

            {/* Location & Current Position Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-black uppercase tracking-wider text-zinc-400 mb-1.5">
                  Location
                </label>
                <input
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full bg-zinc-900/60 border border-zinc-800 rounded-xl px-4 py-2.5 text-xs text-zinc-100 outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/20 transition-all placeholder-zinc-600"
                  placeholder="e.g. San Francisco, CA (or Remote)"
                />
              </div>

              <div>
                <label className="block text-[10px] font-black uppercase tracking-wider text-zinc-400 mb-1.5">
                  Current Role / Position
                </label>
                <input
                  value={currentPosition}
                  onChange={(e) => setCurrentPosition(e.target.value)}
                  className="w-full bg-zinc-900/60 border border-zinc-800 rounded-xl px-4 py-2.5 text-xs text-zinc-100 outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/20 transition-all placeholder-zinc-600"
                  placeholder="e.g. Software Engineer at Vercel"
                />
              </div>
            </div>

            {/* Biography */}
            <div>
              <label className="block text-[10px] font-black uppercase tracking-wider text-zinc-400 mb-1.5">
                About / Bio
              </label>
              <textarea
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                rows={3}
                className="w-full bg-zinc-900/60 border border-zinc-800 rounded-xl px-4 py-2.5 text-xs text-zinc-100 outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/20 transition-all placeholder-zinc-600 resize-none leading-relaxed"
                placeholder="Share a short bio about what you're passionate about and what you love building..."
              />
            </div>

            {/* Tech Stack */}
            <div>
              <label className="block text-[10px] font-black uppercase tracking-wider text-zinc-400 mb-1.5">
                Skills & Tech Stack (Comma separated)
              </label>
              <input
                value={skills}
                onChange={(e) => setSkills(e.target.value)}
                className="w-full bg-zinc-900/60 border border-zinc-800 rounded-xl px-4 py-2.5 text-xs text-zinc-100 outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/20 transition-all placeholder-zinc-600"
                placeholder="React, Next.js, TypeScript, Node.js, TailwindCSS, MongoDB"
              />
            </div>

            {/* Social Links Subgroup */}
            <div className="pt-4 border-t border-zinc-900">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h4 className="text-xs font-black uppercase tracking-wider text-zinc-300">
                    Social & Web Presence
                  </h4>
                  <p className="text-[10px] text-zinc-500">
                    Connect your GitHub, portfolio, LinkedIn, and social profiles
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleAddSocialLink}
                  disabled={socialLinks.length >= 6}
                  className="text-xs text-emerald-400 hover:text-emerald-300 font-bold flex items-center gap-1.5 cursor-pointer disabled:opacity-50 px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/20"
                >
                  <i className="fa-solid fa-plus text-[10px]" />
                  <span>Add ({socialLinks.length}/6)</span>
                </button>
              </div>

              <div className="space-y-2.5">
                {socialLinks.map((link, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 p-3 bg-zinc-900/30 border border-zinc-850 rounded-2xl"
                  >
                    <select
                      value={link.platform}
                      onChange={(e) =>
                        handleSocialLinkChange(idx, "platform", e.target.value)
                      }
                      className="bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-zinc-200 outline-none focus:border-emerald-500/50 cursor-pointer"
                    >
                      <option value="github">GitHub</option>
                      <option value="linkedin">LinkedIn</option>
                      <option value="leetcode">LeetCode</option>
                      <option value="twitter">Twitter / X</option>
                      <option value="youtube">YouTube</option>
                      <option value="portfolio">Portfolio</option>
                      <option value="custom">Website / Custom</option>
                    </select>

                    <input
                      value={link.url}
                      onChange={(e) =>
                        handleSocialLinkChange(idx, "url", e.target.value)
                      }
                      className="flex-1 bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-zinc-100 outline-none focus:border-emerald-500/50 placeholder-zinc-650"
                      placeholder="https://..."
                    />

                    <button
                      type="button"
                      onClick={() => handleRemoveSocialLink(idx)}
                      className="text-zinc-500 hover:text-red-400 w-8 h-8 flex items-center justify-center rounded-xl hover:bg-zinc-850 self-end sm:self-center transition-colors cursor-pointer"
                    >
                      <i className="fa-solid fa-trash-can text-xs" />
                    </button>
                  </div>
                ))}
                {socialLinks.length === 0 && (
                  <p className="text-[11px] text-zinc-600 italic py-1">
                    No social profiles linked yet.
                  </p>
                )}
              </div>
            </div>

            {/* Experience Subgroup */}
            <div className="pt-4 border-t border-zinc-900">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h4 className="text-xs font-black uppercase tracking-wider text-zinc-300">
                    Work History
                  </h4>
                  <p className="text-[10px] text-zinc-500">
                    Add previous software roles, internships, or freelance experience
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleAddExperience}
                  className="text-xs text-emerald-400 hover:text-emerald-300 font-bold flex items-center gap-1.5 cursor-pointer px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/20"
                >
                  <i className="fa-solid fa-plus text-[10px]" />
                  <span>Add Role</span>
                </button>
              </div>

              <div className="space-y-2.5">
                {pastWork.map((work, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 bg-zinc-900/30 border border-zinc-850 rounded-2xl space-y-2 relative"
                  >
                    <button
                      type="button"
                      onClick={() => handleRemoveExperience(idx)}
                      className="absolute top-2.5 right-2.5 text-zinc-500 hover:text-red-400 w-6 h-6 flex items-center justify-center rounded-lg hover:bg-zinc-850 transition-colors cursor-pointer"
                    >
                      <i className="fa-solid fa-trash-can text-xs" />
                    </button>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-2 pr-6">
                      <input
                        value={work.company}
                        onChange={(e) =>
                          handleExperienceChange(idx, "company", e.target.value)
                        }
                        className="bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-1.5 text-xs text-zinc-100 outline-none focus:border-emerald-500/50 placeholder-zinc-650"
                        placeholder="Company Name"
                      />
                      <input
                        value={work.position}
                        onChange={(e) =>
                          handleExperienceChange(idx, "position", e.target.value)
                        }
                        className="bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-1.5 text-xs text-zinc-100 outline-none focus:border-emerald-500/50 placeholder-zinc-650"
                        placeholder="Role / Title"
                      />
                      <input
                        value={work.years}
                        onChange={(e) =>
                          handleExperienceChange(idx, "years", e.target.value)
                        }
                        className="bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-1.5 text-xs text-zinc-100 outline-none focus:border-emerald-500/50 placeholder-zinc-650"
                        placeholder="2023 - Present"
                      />
                    </div>
                  </div>
                ))}
                {pastWork.length === 0 && (
                  <p className="text-[11px] text-zinc-600 italic py-1">
                    No work experience entries added yet.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-zinc-850/80 bg-zinc-900/40">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 text-xs font-semibold text-zinc-400 hover:text-zinc-200 transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => saveProfileMutation.mutate()}
            disabled={saveProfileMutation.isPending}
            className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-black rounded-xl px-6 py-2.5 text-xs transition-all disabled:opacity-50 shadow-[0_0_15px_rgba(16,185,129,0.3)] cursor-pointer"
          >
            {saveProfileMutation.isPending ? (
              <>
                <i className="fa-solid fa-circle-notch fa-spin text-xs" />
                <span>Saving...</span>
              </>
            ) : (
              <span>Save Changes</span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
