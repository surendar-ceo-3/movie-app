import { Link } from 'react-router-dom';
import { getFavorites } from '../store/favorites';

export default function Navbar() {
  const favorites = getFavorites();

  return (
    <nav className="bg-gray-900 text-white p-4">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold">🎬 Movie App</Link>
        <div className="space-x-4">
          <Link to="/" className="hover:text-gray-300">Home</Link>
          <Link to="/favorites" className="hover:text-gray-300 relative">
            Favorites
            {favorites.length > 0 && (
              <span className="absolute -top-2 -right-4 bg-red-500 text-xs rounded-full px-2 py-1">
                {favorites.length}
              </span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
}