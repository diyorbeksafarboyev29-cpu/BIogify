import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200 mt-16">
      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* 1-ustun: Logo va qisqa matn */}
          <div>
            <Link
              to="/"
              className="text-xl font-bold text-indigo-600 no-underline"
            >
              BlogPaost
            </Link>
            <p className="mt-3 text-sm text-slate-500">
              Dasturlash, dizayn va zamonaviy texnologiyalar haqida foydali
              maqolalar.
            </p>
          </div>

          {/* 2-ustun: Sahifalar */}
          <div>
            <h4 className="text-sm font-semibold text-slate-900 mb-3">
              Sahifalar
            </h4>
            <ul className="space-y-2 text-sm text-slate-600 list-none p-0">
              <li>
                <Link to="/" className="hover:text-indigo-600 no-underline">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/posts"
                  className="hover:text-indigo-600 no-underline"
                >
                  Posts
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="hover:text-indigo-600 no-underline"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  to="/categories"
                  className="hover:text-indigo-600 no-underline"
                >
                  Categories
                </Link>
              </li>
            </ul>
          </div>

          {/* 3-ustun: Hisob */}
          <div>
            <h4 className="text-sm font-semibold text-slate-900 mb-3">Hisob</h4>
            <ul className="space-y-2 text-sm text-slate-600 list-none p-0">
              <li>
                <Link
                  to="/login"
                  className="hover:text-indigo-600 no-underline"
                >
                  Log In
                </Link>
              </li>
              <li>
                <Link
                  to="/register"
                  className="hover:text-indigo-600 no-underline"
                >
                  Get Started
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Pastki chiziq */}
        <div className="border-t border-slate-100 mt-8 pt-6 text-center text-xs text-slate-500">
          © 2026 BlogPaost. Barcha huquqlar himoyalangan.
        </div>
      </div>
    </footer>
  );
}

export default Footer;
