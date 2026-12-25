import React from "react";
import { useParams, Link } from "react-router-dom";
import posts from "./Posts";

function PostDetails() {
  const { id } = useParams();
  const post = posts.find((item) => item.id === Number(id));

  if (!post) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-10 text-center">
        <h2 className="text-2xl font-bold text-slate-900">Maqola topilmadi</h2>
        <Link
          to="/"
          className="inline-block mt-4 text-indigo-600 font-semibold"
        >
          ← Bosh sahifaga qaytish
        </Link>
      </div>
    );
  }

  return (
    <article className="max-w-3xl mx-auto px-6 py-10">
      <Link
        to="/"
        className="text-sm text-indigo-600 font-semibold hover:underline"
      >
        ← Orqaga
      </Link>

      <div className="mt-6 h-64 bg-indigo-50 rounded-xl mb-6" />

      <div className="flex gap-2 mb-4 text-xs">
        <span className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full">
          {post.category}
        </span>
        <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full">
          {post.readTime}
        </span>
        <span className="text-slate-500 py-1 ml-auto">{post.date}</span>
      </div>

      <h1 className="text-3xl font-bold text-slate-900 mb-4">{post.title}</h1>
      <p className="text-slate-700 leading-relaxed">{post.excerpt}</p>
    </article>
  );
}

export default PostDetails;
