import axios from 'axios';
import type { Movie } from "../types/movie";

const BASE_URL = 'https://api.themoviedb.org/3/search/movie';
const VITE_TMDB_TOKEN = 'eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI3Y2Y3ZjMwMjg5YzAyNjc0NWQ3NDMyODA4YjVkMGZlMSIsIm5iZiI6MTc4MTgwNjQxMi4xOTUwMDAyLCJzdWIiOiI2YTM0MzU0Y2FmY2JjZmI2ZTg1MmMxZjIiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.VPpvxKgCywoJsCt6c1wAR3k8-FenWuirZa5NfbTXgeY'

interface FetchMoviesResponse {
    page: number;
    results: Movie[];
    total_pages: number;
    total_results: number;
}

async function fetchMovies(query: string): Promise<Movie[]> {
    try {
        const { data} = await axios.get<FetchMoviesResponse>(BASE_URL, {
            params: {
                query,
            },
            headers: {
                accept: 'application/json',
                Authorization: `Bearer ${VITE_TMDB_TOKEN}`
            }
        });
        return data.results;
    } catch (error) {
        console.error("Error fetching movies:", error);
        throw error;
    }
}

export default fetchMovies;
     
  