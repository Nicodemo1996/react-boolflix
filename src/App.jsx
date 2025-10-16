import React, { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar";
import MediaCard from "./components/MediaCard";
import { searchMovies, searchTV, getPopularMovies, getPopularTV } from "./api";

export default function App() {
  const [page, setPage] = useState("home");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [popularMovies, setPopularMovies] = useState([]);
  const [popularTV, setPopularTV] = useState([]);
  const [filter, setFilter] = useState("all"); // all, movies, tv

  const [movieResults, setMovieResults] = useState([]);
  const [tvResults, setTvResults] = useState([]);

  useEffect(() => {
    async function fetchPopular() {
      try {
        const [movies, tv] = await Promise.all([getPopularMovies(), getPopularTV()]);
        setPopularMovies(movies);
        setPopularTV(tv);
      } catch (err) {
        console.error(err);
      }
    }
    fetchPopular();
  }, []);

  async function handleSearch(query) {
    setPage("results");
    setLoading(true);
    setError("");
    setMovieResults([]);
    setTvResults([]);

    try {
      const [movies, series] = await Promise.all([searchMovies(query), searchTV(query)]);
      setMovieResults(movies);
      setTvResults(series);
    } catch (err) {
      setError("Errore nella ricerca 😞");
    } finally {
      setLoading(false);
    }
  }

  const goHome = () => {
    setPage("home");
    setFilter("all");
  };

  const filteredItems = () => {
    if (filter === "movies") return popularMovies;
    if (filter === "tv") return popularTV;
    return [...popularMovies, ...popularTV];
  };

  return (
    <div className="app">
      <header>
        <h1>🎬 BoolFlix</h1>
        <SearchBar onSearch={handleSearch} />
        {page === "results" && <button onClick={goHome} className="home-btn">Home</button>}
      </header>

      {loading && <p className="loading">Caricamento...</p>}
      {error && <p className="error">{error}</p>}

      <div className="content">
        {page === "home" && (
          <div className="home-section">
            <div className="filter-buttons">
              <button className={filter === "all" ? "active" : ""} onClick={() => setFilter("all")}>Tutti</button>
              <button className={filter === "movies" ? "active" : ""} onClick={() => setFilter("movies")}>Film</button>
              <button className={filter === "tv" ? "active" : ""} onClick={() => setFilter("tv")}>Serie TV</button>
            </div>
            <div className="results-grid">
              {filteredItems().map(item => <MediaCard key={item.id} item={item} />)}
            </div>
          </div>
        )}

        {page === "results" && (
          <>
            <h2>🎥 Risultati Film</h2>
            <div className="results-grid">
              {movieResults.length ? movieResults.map(m => <MediaCard key={m.id} item={m} />) : <p>Nessun film trovato</p>}
            </div>
            <h2>📺 Risultati Serie TV</h2>
            <div className="results-grid">
              {tvResults.length ? tvResults.map(tv => <MediaCard key={tv.id} item={tv} />) : <p>Nessuna serie TV trovata</p>}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
