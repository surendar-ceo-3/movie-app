import { useState } from 'react';

export default function SearchBar({ onSearch }) {
  const [query, setQuery] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query);
      setQuery('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="relative mb-8">
      <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-2xl text-gray-400">
        🔍
      </div>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search for movies..."
        className="w-full px-6 py-4 pl-14 text-lg rounded-full border-2 border-purple-300 focus:border-purple-600 focus:outline-none shadow-lg transition-all duration-300 bg-white/90 backdrop-blur-sm"
      />
      <button
        type="submit"
        className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-2 rounded-full hover:from-purple-700 hover:to-blue-700 transition-all duration-300 font-semibold shadow-md hover:shadow-lg"
      >
        Search
      </button>
    </form>
  );
}