import React from "react";

function Hero({ query, setQuery, onSearch }) {
  return (
    <section
      style={{
        backgroundColor: "#f5f3ff",
        padding: "48px 16px",
        textAlign: "center",
      }}
    >
      <p
        style={{
          fontSize: "12px",
          fontWeight: "600",
          color: "#4f46e5",
          letterSpacing: "1px",
          textTransform: "uppercase",
          marginBottom: "8px",
        }}
      >
        Welcome to BlogPaost
      </p>

      <h1
        style={{
          fontSize: "36px",
          fontWeight: "700",
          color: "#0f172a",
          marginBottom: "10px",
        }}
      >
        Explore Our Posts
      </h1>

      <p
        style={{
          fontSize: "15px",
          color: "#475569",
          maxWidth: "560px",
          margin: "0 auto 24px auto",
        }}
      >
        Discover insightful articles, expert tutorials, and stories from our
        community.
      </p>

      <form
        onSubmit={onSearch}
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "8px",
          maxWidth: "480px",
          margin: "0 auto",
        }}
      >
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search articles, topics or tags..."
          style={{
            flex: 1,
            padding: "10px 14px",
            fontSize: "14px",
            border: "1px solid #cbd5e1",
            borderRadius: "8px",
            backgroundColor: "#ffffff",
            outline: "none",
          }}
        />
        <button
          type="submit"
          style={{
            padding: "10px 20px",
            fontSize: "14px",
            fontWeight: "600",
            color: "#ffffff",
            backgroundColor: "#4f46e5",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Search
        </button>
      </form>
    </section>
  );
}

export default Hero;
