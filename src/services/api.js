const API_KEY = "5c4c8cadccccb6d5025d67704526f1de";
const BASE_URL = "https://api.themoviedb.org/3";

export const getPopularMovies = async() => {
    return fetch(`${BASE_URL}/discover/movie?api_key=${API_KEY}`)
        .then(response => response.json());
}

export const searchMovies = async(query) => {
    const response = await fetch(`${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`);
    const data = await response.json();
    return data.results;
}