import React, { useState } from "react";

export default function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!query.trim()) return;
    onSearch(query);
  }

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Cerca un film o una serie..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button type="submit">Cerca</button>
    </form>
  );
}
