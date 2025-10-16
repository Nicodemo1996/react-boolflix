const API_KEY = 'ab4b14eee7abbaa60e427df12684a56e';
const BASE_URL = 'https://api.themoviedb.org/3';

//   FILM
export async function searchMovies(query) {
  const response = await fetch(
    `${BASE_URL}/search/movie?api_key=${API_KEY}&language=it-IT&query=${encodeURIComponent(query)}`
  );
  const data = await response.json();
  return data.results;
}

//  SERIE TV
export async function searchTV(query) {
  const response = await fetch(
    `${BASE_URL}/search/tv?api_key=${API_KEY}&language=it-IT&query=${encodeURIComponent(query)}`
  );
  const data = await response.json();
  return data.results;
}
