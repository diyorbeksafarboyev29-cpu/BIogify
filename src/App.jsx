import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import PostDetails from "./pages/PostDetails";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route
            path="/posts"
            element={
              <h2 className="p-6 text-xl font-semibold">Posts sahifasi</h2>
            }
          />
          <Route path="/posts/:id" element={<PostDetails />} />
          <Route
            path="/about"
            element={
              <h2 className="p-6 text-xl font-semibold">About sahifasi</h2>
            }
          />
          <Route
            path="/categories"
            element={
              <h2 className="p-6 text-xl font-semibold">Categories sahifasi</h2>
            }
          />
          <Route
            path="/login"
            element={
              <h2 className="p-6 text-xl font-semibold">Login sahifasi</h2>
            }
          />
          <Route
            path="/register"
            element={
              <h2 className="p-6 text-xl font-semibold">Register sahifasi</h2>
            }
          />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;
