const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";

export const fetchMoviesByLanguage = async (language, page = 1) => {
    if (!API_KEY) {
        console.warn("TMDB API Key is missing. Using fallback/mock data if available.");
        return [];
    }

    try {
        const response = await fetch(
            `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_original_language=${language}&sort_by=popularity.desc&page=${page}`
        );
        const data = await response.json();

        if (data.results) {
            return data.results.map(movie => ({
                id: movie.id,
                title: movie.title,
                description: movie.overview,
                image: `https://image.tmdb.org/t/p/w500${movie.poster_path}`,
                rating: movie.vote_average ? movie.vote_average.toFixed(1) : "N/A",
                genre: "Movie", // Simplified, as genre needs another API call or map
                location: "Chennai, India", // Default for booking context
                theater: "PVR Cinemas"     // Default for booking context
            }));
        }
        return [];
    } catch (error) {
        console.error("Error fetching movies:", error);
        return [];
    }
};
