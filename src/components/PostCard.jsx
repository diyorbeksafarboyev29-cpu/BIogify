import React from "react";
import { Link } from "react-router-dom";

function PostCard({ post }) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm flex flex-col justify-between">
      <div>
        {/* Rasm o'rni (keyin <img> qo'yasiz) */}
        <div className="h-40 bg-indigo-50 rounded-lg mb-4" />

        {/* Kategoriya va o'qish vaqti */}
        <div className="flex gap-2 mb-3 text-xs">
          <span className="bg-indigo-100 text-indigo-700 px-2.5 py-1 rounded-full">
            {post.category}
          </span>
          <span className="bg-slate-100 text-slate-600 px-2.5 py-1 rounded-full">
            {post.readTime}
          </span>
        </div>

        {/* Sarlavha va qisqa matn */}
        <h3 className="text-base font-semibold text-slate-900 mb-2">
          {post.title}
        </h3>
        <p className="text-sm text-slate-600 mb-4">{post.excerpt}</p>
      </div>

      {/* Sana va Read More havolasi */}
      <div className="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100">
        <span>{post.date}</span>
        <Link
          to={post.to}
          className="text-indigo-600 font-semibold no-underline hover:underline"
        >
          Read More →
        </Link>
      </div>
    </div>
  );
}

export default PostCard;
