import React from "react";
import { getTechIconClass } from "@/shared/lib/techIcons";
import { getNormalizedLinks, getPlatformConfig } from "@/shared/lib/socialLinks";

export default function ProfileSidebar({ profile, user }) {
  const normalizedLinks = getNormalizedLinks(profile?.socialLinks);

  return (
    <div className="space-y-6">
      {/* ── Developer Professional Card ── */}
      <section className="bg-zinc-950/60 border border-zinc-800/80 rounded-3xl p-6 backdrop-blur-md shadow-xl">
        <h3 className="text-xs font-black uppercase tracking-widest text-zinc-400 flex items-center gap-2 mb-4">
          <i className="fa-solid fa-id-badge text-emerald-400" aria-hidden="true" />
          <span>Professional Info</span>
        </h3>

        <div className="space-y-4">
          <div>
            <span className="text-[10px] text-zinc-400 uppercase tracking-wider font-extrabold">
              Current Role
            </span>
            <p className="text-sm font-bold text-zinc-100 mt-1 flex items-center gap-2">
              <i className="fa-solid fa-briefcase text-xs text-emerald-400/80" />
              <span>{profile?.currentPosition || "Independent Builder"}</span>
            </p>
          </div>

          {profile?.location && (
            <div>
              <span className="text-[10px] text-zinc-400 uppercase tracking-wider font-extrabold">
                Location
              </span>
              <p className="text-sm font-semibold text-zinc-200 mt-1 flex items-center gap-2">
                <i className="fa-solid fa-map-pin text-xs text-emerald-400/80" />
                <span>{profile.location}</span>
              </p>
            </div>
          )}

          {/* Web Presence Links */}
          <div className="pt-3 border-t border-zinc-900/90">
            <span className="text-[10px] text-zinc-400 uppercase tracking-wider font-extrabold">
              Web Presence
            </span>
            <div className="flex flex-col gap-2 mt-2.5">
              {normalizedLinks.map((link, idx) => {
                const config = getPlatformConfig(link.platform);
                return (
                  <a
                    key={idx}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between p-2 rounded-xl bg-zinc-900/40 hover:bg-zinc-900/80 border border-zinc-850/60 hover:border-emerald-500/30 text-xs font-medium text-zinc-300 hover:text-emerald-400 transition-all"
                  >
                    <div className="flex items-center gap-2.5">
                      <i className={`${config.icon} text-sm text-zinc-400 group-hover:text-emerald-400 transition-colors`} />
                      <span className="font-semibold">{config.label}</span>
                    </div>
                    <i className="fa-solid fa-arrow-up-right-from-square text-[10px] text-zinc-400 group-hover:text-emerald-400 transition-colors" />
                  </a>
                );
              })}
              {normalizedLinks.length === 0 && (
                <p className="text-zinc-400 text-xs italic py-1">
                  No social profiles linked.
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── Technical Stack & Skills Card ── */}
      <section className="bg-zinc-950/60 border border-zinc-800/80 rounded-3xl p-6 backdrop-blur-md shadow-xl">
        <h3 className="text-xs font-black uppercase tracking-widest text-zinc-400 flex items-center gap-2 mb-4">
          <i className="fa-solid fa-cubes-stacked text-emerald-400" aria-hidden="true" />
          <span>Tech Stack & Skills</span>
        </h3>

        {profile?.skills && profile.skills.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {profile.skills.map((skill, idx) => (
              <div
                key={idx}
                className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-zinc-900/70 border border-zinc-800/90 hover:border-emerald-500/40 transition-colors shadow-sm group"
              >
                <i
                  className={`${getTechIconClass(skill)} text-xs text-emerald-400/80 group-hover:text-emerald-400 transition-colors`}
                  aria-hidden="true"
                />
                <span className="text-xs font-bold text-zinc-200">
                  {skill}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-zinc-400 text-xs italic">No skills listed yet.</p>
        )}
      </section>

      {/* ── Interests Card ── */}
      {user?.interests && user.interests.length > 0 && (
        <section className="bg-zinc-950/60 border border-zinc-800/80 rounded-3xl p-6 backdrop-blur-md shadow-xl">
          <h3 className="text-xs font-black uppercase tracking-widest text-zinc-400 flex items-center gap-2 mb-4">
            <i className="fa-regular fa-compass text-emerald-400" aria-hidden="true" />
            <span>Interests</span>
          </h3>
          <div className="flex flex-wrap gap-2">
            {user.interests.map((interest, idx) => (
              <span
                key={idx}
                className="bg-zinc-900/40 text-zinc-300 border border-zinc-850 px-3 py-1 rounded-xl text-xs font-semibold capitalize"
              >
                #{interest}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* ── Work Experience Timeline Card ── */}
      {profile?.pastWork && profile.pastWork.length > 0 && (
        <section className="bg-zinc-950/60 border border-zinc-800/80 rounded-3xl p-6 backdrop-blur-md shadow-xl">
          <h3 className="text-xs font-black uppercase tracking-widest text-zinc-400 flex items-center gap-2 mb-4">
            <i className="fa-solid fa-briefcase text-emerald-400" aria-hidden="true" />
            <span>Work History</span>
          </h3>
          <div className="space-y-4">
            {profile.pastWork.map((work, idx) => (
              <div
                key={idx}
                className="border-l-2 border-zinc-850 pl-4 relative py-1 hover:border-emerald-500/50 transition-colors"
              >
                <div className="absolute w-2.5 h-2.5 rounded-full bg-emerald-500 -left-[5px] top-2 ring-4 ring-zinc-950 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                <p className="text-xs font-extrabold text-zinc-100">
                  {work.position || "Developer"}
                </p>
                <p className="text-xs font-medium text-emerald-400/90 mt-0.5">
                  {work.company}
                </p>
                {work.years && (
                  <p className="text-[10px] text-zinc-400 mt-1 font-bold uppercase tracking-wider">
                    {work.years}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
