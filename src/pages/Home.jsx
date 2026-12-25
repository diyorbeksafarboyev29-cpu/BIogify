import React from "react";
import PostCard from "../components/PostCard";
import posts from "./Posts";

function Home() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-10">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-slate-900">Explore Our Posts</h1>
        <p className="mt-2 text-slate-500">Maqolalarni ko‘rib chiqing.</p>

        <div className="my-7 flex justify-center gap-2">
          <input
            type="text"
            placeholder="Qidirish..."
            className="w-60 px-3 py-2 border border-slate-300 rounded-md bg-white"
          />
          <button
            type="button"
            className="px-4 py-2 bg-indigo-600 text-white rounded-md cursor-pointer"
          >
            Search
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        {posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </section>
  );
}

export default Home;
