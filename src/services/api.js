// OMDB API Configuration
const API_KEY = "463ab4c3"; // Your OMDB API key
const BASE_URL = "https://www.omdbapi.com/";

console.log("🎬 OMDB API Key loaded:", API_KEY ? "✅ Present" : "❌ Missing");

// Helper function to transform OMDB data to our app's format
const transformMovieData = (omdbMovie) => {
  // Handle poster URL - use direct OMDB URL or fallback
  let posterUrl = null;
  if (omdbMovie.Poster && omdbMovie.Poster !== "N/A") {
    posterUrl = omdbMovie.Poster;
  }
  
  return {
    id: omdbMovie.imdbID,
    title: omdbMovie.Title,
    poster_path: posterUrl,
    release_date: omdbMovie.Year ? `${omdbMovie.Year}-01-01` : "Unknown",
    overview: omdbMovie.Plot || "No description available.",
    vote_average: omdbMovie.imdbRating ? parseFloat(omdbMovie.imdbRating) : 0,
    genre: omdbMovie.Genre || "Unknown"
  };
};

export const getPopularMovies = async () => {
  try {
    // OMDB doesn't have a "popular" endpoint, so we'll search for popular terms
    const popularSearches = ["marvel", "avengers", "batman", "star wars", "joker"];
    const randomSearch = popularSearches[Math.floor(Math.random() * popularSearches.length)];
    
    const response = await fetch(`${BASE_URL}?s=${encodeURIComponent(randomSearch)}&apikey=${API_KEY}&type=movie`);
    console.log("Popular movies response status:", response.status);
    
    if (!response.ok) {
      throw new Error(`OMDB API error: ${response.status}`);
    }
    
    const data = await response.json();
    
    if (data.Response === "False") {
      throw new Error(data.Error || "Failed to fetch popular movies");
    }
    
    // Transform and return movies
    return data.Search.map(transformMovieData).filter(movie => movie.poster_path);
  } catch (error) {
    console.error("Popular movies fetch error:", error);
    throw error;
  }
};

export const searchMovies = async (query) => {
  try {
    const url = `${BASE_URL}?s=${encodeURIComponent(query)}&apikey=${API_KEY}&type=movie`;
    console.log("🔍 Search URL:", url);
    
    const response = await fetch(url);
    console.log("Search response status:", response.status);
    
    if (!response.ok) {
      throw new Error(`OMDB API error: ${response.status}`);
    }
    
    const data = await response.json();
    console.log("🎬 Search results:", data);
    
    if (data.Response === "False") {
      console.log("❌ No movies found:", data.Error);
      return []; // Return empty array instead of throwing error
    }
    
    // Transform and return movies
    const movies = data.Search.map(transformMovieData).filter(movie => movie.poster_path);
    console.log(`✅ Found ${movies.length} movies with posters`);
    return movies;
  } catch (error) {
    console.error("❌ Search fetch error:", error);
    throw error;
  }
};
