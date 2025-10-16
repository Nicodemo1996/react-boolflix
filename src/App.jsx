import React, { useState } from "react";
import SearchBar from "./components/SearchBar";
import MediaCard from "./components/MediaCard";
import { searchMovies, searchTV } from "./api";

export default function App() {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSearch(query) {
    setLoading(true);
    setError("");
    try {
      const [movies, series] = await Promise.all([
        searchMovies(query),
        searchTV(query),
      ]);
      const combined = [...movies, ...series];
      setResults(combined);
    } catch (err) {
      console.error(err);
      setError("Errore nella ricerca 😞");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="app">
      <header>
        <h1>🎬 BoolFlix</h1>
        <SearchBar onSearch={handleSearch} />
      </header>

      {loading && <p className="loading">Caricamento...</p>}
      {error && <p className="error">{error}</p>}

      <div className="results">
        {results.map((item) => (
          <MediaCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}
