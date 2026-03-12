import { useState, useEffect } from 'react';
import MovieCard from '../components/MovieCard';
import SkeletonCard from '../components/SkeletonCard';
import { getPopularMovies, searchMovies } from '../services/tmdb';

export default function HomePage() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchInput, setSearchInput] = useState('');

  useEffect(() => {
    fetchMovies();
  }, [currentPage, searchQuery]);

  const fetchMovies = async () => {
    try {
      setLoading(true);
      setError('');
      let data;
      
      if (searchQuery) {
        data = await searchMovies(searchQuery, currentPage);
      } else {
        data = await getPopularMovies(currentPage);
      }
      
      setMovies(data.results);
      setTotalPages(Math.min(data.total_pages, 500));
    } catch (err) {
      setError('Failed to fetch movies. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchInput.trim()) {
      setSearchQuery(searchInput);
      setCurrentPage(1);
    }
  };

  const clearSearch = () => {
    setSearchQuery('');
    setSearchInput('');
    setCurrentPage(1);
  };

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="glass-container">
        {/* 🎨 HEADER SECTION */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-6">
          <div className="text-center md:text-left">
            <h1 className="text-5xl md:text-6xl font-black mb-2">
              <span className="gradient-text">🎬 CINEMA</span>
              <span className="text-white block text-3xl md:text-4xl mt-2">WORLD</span>
            </h1>
            <p className="text-gray-300 text-lg max-w-md">
              Discover millions of movies, explore trending titles, and build your collection
            </p>
          </div>
          
          {/* Page Badge */}
          {!searchQuery && (
            <div className="page-badge flex items-center gap-3">
              <span className="text-purple-200">Page</span>
              <span className="text-2xl font-bold text-white">{currentPage}</span>
              <span className="text-purple-200">of</span>
              <span className="text-2xl font-bold text-white">{totalPages}</span>
            </div>
          )}
        </div>

        {/* 🔍 SEARCH BAR */}
        <div className="search-wrapper">
          <span className="search-icon">🔍</span>
          <form onSubmit={handleSearch} className="w-full">
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search for movies, actors, genres..."
              className="search-input"
            />
            <button type="submit" className="search-button">
              Search
            </button>
          </form>
        </div>
        
        {/* Error Message */}
        {error && (
          <div className="error-message">
            <span className="text-2xl">⚠️</span>
            <span>{error}</span>
          </div>
        )}
        
        {/* Loading Skeletons */}
        {loading ? (
          <div className="movie-grid">
            {[...Array(8)].map((_, i) => <SkeletonCard key={i} />)}
          </div>
        ) : (
          <>
            {/* Movies Grid */}
            {movies.length === 0 ? (
              <div className="empty-state">
                <p className="text-2xl mb-4">🎬 No movies found</p>
                {searchQuery && (
                  <button onClick={clearSearch} className="clear-btn">
                    Browse All Movies
                  </button>
                )}
              </div>
            ) : (
              <>
                {/* Search Result Info */}
                {searchQuery && (
                  <div className="flex justify-between items-center mb-6 px-2">
                    <p className="text-gray-300">
                      Found <span className="font-bold text-pink-400">{movies.length}</span> results for "
                      <span className="text-white font-semibold">{searchQuery}</span>"
                    </p>
                    <button 
                      onClick={clearSearch}
                      className="text-pink-400 hover:text-pink-300 font-semibold transition flex items-center gap-1"
                    >
                      <span>✕</span> Clear search
                    </button>
                  </div>
                )}

                {/* Movie Cards Grid */}
                <div className="movie-grid">
                  {movies.map(movie => (
                    <MovieCard key={movie.id} movie={movie} />
                  ))}
                </div>
                
                {/* Pagination */}
                {!searchQuery && movies.length > 0 && (
                  <div className="flex justify-center items-center gap-3 mt-10 flex-wrap">
                    <button
                      onClick={() => setCurrentPage(p => p - 1)}
                      disabled={currentPage === 1}
                      className="pagination-btn"
                    >
                      ← Prev
                    </button>
                    
                    {[...Array(Math.min(5, totalPages))].map((_, i) => {
                      const pageNum = i + 1;
                      return (
                        <button
                          key={pageNum}
                          onClick={() => setCurrentPage(pageNum)}
                          className={`pagination-btn ${currentPage === pageNum ? 'active' : ''}`}
                        >
                          {pageNum}
                        </button>
                      );
                    })}
                    
                    {totalPages > 5 && <span className="text-white">...</span>}
                    
                    <button
                      onClick={() => setCurrentPage(p => p + 1)}
                      disabled={currentPage === totalPages}
                      className="pagination-btn"
                    >
                      Next →
                    </button>
                  </div>
                )}
              </>
            )}
          </>
        )}

        {/* Footer Note */}
        <div className="text-center mt-8 text-gray-400 text-sm">
          Data provided by TMDB | 🎥 Enjoy your movie journey
        </div>
      </div>
    </div>
  );
}