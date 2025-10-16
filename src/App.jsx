import { useState } from 'react';
import SearchBar from './SearchBar';
import MovieList from './MovieList';
import { searchMovies } from './api';

function App() {
  const [movies, setMovies] = useState([]);

  const handleSearch = async (query) => {
    const results = await searchMovies(query);
    setMovies(results);
  };

  return (
    <div>
      <h1>BoolFlix</h1>
      <SearchBar onSearch={handleSearch} />
      <MovieList movies={movies} />
    </div>
  );
}

export default App;
