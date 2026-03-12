import axios from 'axios';

const BASE_URL = 'https://tmdb-proxy-tau-opal.vercel.app/api/tmdb';

// Get popular movies
export const getPopularMovies = async (page = 1) => {
  try {
    const response = await axios.get(`${BASE_URL}/movie/popular`, {
      params: { page }
    });
    return response.data;
  } catch (error) {
    console.error('Error in getPopularMovies:', error);
    throw error;
  }
};

// Search movies
export const searchMovies = async (query, page = 1) => {
  try {
    const response = await axios.get(`${BASE_URL}/search/movie`, {
      params: { query, page }
    });
    return response.data;
  } catch (error) {
    console.error('Error in searchMovies:', error);
    throw error;
  }
};