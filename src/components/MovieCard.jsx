import { useState, useEffect } from 'react';
import { isFavorite, addFavorite, removeFavorite } from '../store/favorites';

const IMAGE_URL = import.meta.env.VITE_TMDB_IMAGE_URL;

export default function MovieCard({ movie }) {
  const [favorite, setFavorite] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    setFavorite(isFavorite(movie.id));
  }, [movie.id]);

  const toggleFavorite = (e) => {
    e.preventDefault();
    if (favorite) {
      removeFavorite(movie.id);
    } else {
      addFavorite(movie);
    }
    setFavorite(!favorite);
  };

  const voteAverage = movie.vote_average || 0;
  const starPercentage = (voteAverage / 10) * 100;

  // Get vote count color based on rating
  const getVoteColor = () => {
    if (voteAverage >= 7) return 'text-emerald-600';
    if (voteAverage >= 5) return 'text-amber-600';
    return 'text-rose-600';
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 group border border-gray-100">
      {/* Image Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-gray-700 to-gray-900 h-64">
        {!imageLoaded && (
          <div className="absolute inset-0 bg-gradient-to-r from-gray-300 to-gray-400 animate-pulse"></div>
        )}
        <img
          src={movie.poster_path ? `${IMAGE_URL}${movie.poster_path}` : 'https://via.placeholder.com/500x750?text=No+Poster'}
          alt={movie.title}
          className={`w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700 ${
            imageLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          onLoad={() => setImageLoaded(true)}
        />
        
        {/* Year Badge - Enhanced */}
        <div className="absolute top-3 right-3 bg-black/80 backdrop-blur-md text-white px-4 py-1.5 rounded-full text-sm font-bold border border-white/30 shadow-lg flex items-center gap-1">
          <span className="text-yellow-400">📅</span>
          {movie.release_date?.split('-')[0] || 'N/A'}
        </div>

        {/* Rating Badge - Enhanced */}
        <div className="absolute bottom-3 left-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white px-4 py-1.5 rounded-full text-sm font-bold shadow-xl flex items-center gap-1.5 border border-white/30">
          <span className="text-yellow-200 text-base">⭐</span>
          <span>{voteAverage.toFixed(1)}</span>
        </div>

        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>

      {/* Content Section */}
      <div className="p-5">
        {/* Title - Enhanced */}
        <h3 className="font-bold text-xl mb-2 text-gray-800 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-600 group-hover:to-pink-600 group-hover:bg-clip-text transition-all duration-300 line-clamp-1">
          {movie.title}
        </h3>
        
        {/* Star Rating Section */}
        <div className="mb-4">
          <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((star) => {
              const filled = star <= Math.round(voteAverage / 2);
              return (
                <span 
                  key={star} 
                  className={`text-2xl transition-all hover:scale-110 ${
                    filled ? 'text-yellow-400 drop-shadow-lg' : 'text-gray-300'
                  }`}
                >
                  {filled ? '★' : '☆'}
                </span>
              );
            })}
            <span className="text-gray-500 text-sm ml-2 font-medium">
              ({voteAverage.toFixed(1)})
            </span>
          </div>
          
          {/* Rating Progress Bar */}
          <div className="mt-2 w-full bg-gray-100 rounded-full h-2 overflow-hidden">
            <div 
              className="bg-gradient-to-r from-amber-400 to-orange-500 h-2 rounded-full transition-all duration-700"
              style={{ width: `${starPercentage}%` }}
            ></div>
          </div>
          
          {/* Vote Count - Enhanced with icon */}
          <div className="flex justify-between items-center mt-3">
            <div className="flex items-center gap-1">
              <span className="text-gray-400 text-sm">👥</span>
              <p className={`text-sm font-semibold ${getVoteColor()}`}>
                {movie.vote_count?.toLocaleString()} votes
              </p>
            </div>
            <span className="text-xs bg-gray-100 px-2 py-1 rounded-full text-gray-600 font-medium">
              ★ {voteAverage.toFixed(1)}
            </span>
          </div>
        </div>

        {/* BUTTON - COMPLETELY DIFFERENT STYLES */}
        <button
          onClick={toggleFavorite}
          className={`w-full py-3.5 rounded-xl font-bold text-base tracking-wide transition-all duration-300 transform hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-3 shadow-lg ${
            favorite 
              ? // FAVORITED BUTTON - RED THEME
                'bg-gradient-to-r from-red-500 via-red-600 to-pink-600 text-white hover:from-red-600 hover:via-red-700 hover:to-pink-700 border-2 border-red-400 hover:shadow-red-500/30'
              : // NORMAL BUTTON - PURPLE THEME
                'bg-gradient-to-r from-purple-600 via-purple-600 to-indigo-600 text-white hover:from-purple-700 hover:via-purple-700 hover:to-indigo-700 border-2 border-purple-400 hover:shadow-purple-500/30'
          }`}
        >
          <span className="text-xl animate-pulse">{favorite ? '❤️' : '🤍'}</span>
          <span className="drop-shadow-md">{favorite ? 'In My Collection' : 'Add to Collection'}</span>
          <span className="text-xs opacity-75 ml-1">{favorite ? '★' : '+'}</span>
        </button>

        {/* Quick Action Hover Text */}
        <p className="text-xs text-center mt-3 text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          {favorite ? 'Click to remove from favorites' : 'Click to add to favorites'}
        </p>
      </div>
    </div>
  );
}