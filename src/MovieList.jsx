function MovieList({ movies }) {
  return (
    <ul>
      {movies.map((movie) => (
        <li key={movie.id}>
          <h3>{movie.title}</h3>
          <p>Titolo originale: {movie.original_title}</p>
          <p>Lingua: {movie.original_language}</p>
          <p>Voto: {movie.vote_average}</p>
        </li>
      ))}
    </ul>
  );
}

export default MovieList;
