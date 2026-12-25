import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <header className="bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Chap: Logo */}
        <Link to="/" className="text-xl font-bold text-indigo-600 no-underline">
          BlogPaost
        </Link>

        {/* O'rta: Menyu */}
        <nav className="flex items-center gap-7 text-sm">
          <Link to="/" className="text-indigo-600 font-semibold no-underline">
            Home
          </Link>
          <Link
            to="/posts"
            className="text-slate-600 hover:text-indigo-600 no-underline"
          >
            Posts
          </Link>
          <Link
            to="/about"
            className="text-slate-600 hover:text-indigo-600 no-underline"
          >
            About
          </Link>
          <Link
            to="/categories"
            className="text-slate-600 hover:text-indigo-600 no-underline"
          >
            Categories
          </Link>
        </nav>

        {/* O'ng: Tugmalar */}
        <div className="flex items-center gap-4 text-sm">
          <Link
            to="/login"
            className="text-slate-700 hover:text-indigo-600 no-underline"
          >
            Log In
          </Link>
          <Link
            to="/register"
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-indigo-700 no-underline"
          >
            Get Started
          </Link>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
