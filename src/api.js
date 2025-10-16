const API_KEY = 'ab4b14eee7abbaa60e427df12684a56e'; // la tua API key TMDB
const BASE_URL = 'https://api.themoviedb.org/3';

export async function searchMovies(query) {
  const response = await fetch(
    `${BASE_URL}/search/movie?api_key=${API_KEY}&language=it-IT&query=${encodeURIComponent(query)}`
  );
  const data = await response.json();
  return data.results;
}
