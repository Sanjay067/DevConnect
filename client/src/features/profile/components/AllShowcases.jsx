import React from "react";
import PostCard from "@/features/feed/components/PostCard";

export default function AllShowcases({
  feedProjects,
  featuredProjects,
  isOwnProfile,
  postsLoading,
}) {
  return (
    <section>
      <div className="flex items-center gap-2 mb-4">
        <i className="fa-solid fa-code-branch text-emerald-400 text-sm" aria-hidden="true" />
        <h2 className="text-xs font-black uppercase tracking-widest text-zinc-400">
          All Showcases
        </h2>
        {feedProjects.length > 0 && (
          <span className="ml-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-zinc-800 text-zinc-400 border border-zinc-700/50">
            {feedProjects.length}
          </span>
        )}
      </div>

      <div className="space-y-4">
        {postsLoading ? (
          <div className="flex justify-center p-12">
            <div className="animate-spin w-6 h-6 border-2 border-emerald-500 border-t-transparent rounded-full" />
          </div>
        ) : feedProjects.length > 0 ? (
          feedProjects.map((post) => (
            <PostCard key={post._id} post={post} showMenu={isOwnProfile} />
          ))
        ) : featuredProjects.length > 0 ? (
          <div className="text-center py-8 px-4 rounded-3xl border border-dashed border-zinc-850 bg-zinc-950/40">
            <p className="text-zinc-500 text-xs font-medium">
              All published showcases are pinned in the featured section above.
            </p>
          </div>
        ) : (
          <div className="text-center py-14 px-4 border border-dashed border-zinc-800 rounded-3xl bg-zinc-950/40 flex flex-col items-center justify-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-zinc-900/60 border border-zinc-800 flex items-center justify-center text-zinc-500">
              <i className="fa-solid fa-laptop-code text-lg text-emerald-500/60" />
            </div>
            <div>
              <p className="text-zinc-300 text-xs font-bold">No showcases published yet</p>
              <p className="text-zinc-500 text-[11px] mt-0.5">Projects and case studies will appear here once posted.</p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
