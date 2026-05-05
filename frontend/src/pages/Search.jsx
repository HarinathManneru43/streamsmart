import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import api from '../services/api';
import MovieCard from '../components/MovieCard';

const Search = () => {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sort, setSort] = useState('popularity');
  const [genre, setGenre] = useState('All');
  
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const query = queryParams.get('q');

  useEffect(() => {
    const fetchSearchResults = async () => {
      if (!query) return;
      
      try {
        setLoading(true);
        const res = await api.get(`/search?q=${query}&sort=${sort}&genre=${genre}`);
        setResults(res.data || []);
      } catch (error) {
        console.error('Error fetching search results:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchSearchResults();
  }, [query, sort, genre]);

  if (!query) {
    return (
      <div className="pt-24 px-4 md:px-12 lg:px-24 min-h-screen">
        <h2 className="text-2xl font-semibold mb-6">Please enter a search term</h2>
      </div>
    );
  }

  return (
    <div className="pt-24 px-4 md:px-12 lg:px-24 min-h-screen">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <h2 className="text-2xl font-semibold text-white">
          Search Results for "{query}"
        </h2>
        
        {/* Filters */}
        <div className="flex gap-4">
          <select 
            value={genre} 
            onChange={(e) => setGenre(e.target.value)}
            className="bg-black/60 border border-gray-600 text-white rounded px-3 py-1.5 focus:outline-none focus:border-white"
          >
            <option value="All">All Categories</option>
            <option value="Action">Action</option>
            <option value="Comedy">Comedy</option>
            <option value="Drama">Drama</option>
            <option value="Sci-Fi">Sci-Fi</option>
            <option value="Thriller">Thriller</option>
            <option value="Horror">Horror</option>
            <option value="Romance">Romance</option>
            <option value="Animation">Animation</option>
            <option value="Telugu">Telugu</option>
            <option value="Tamil">Tamil</option>
            <option value="English">English</option>
          </select>
          
          <select 
            value={sort} 
            onChange={(e) => setSort(e.target.value)}
            className="bg-black/60 border border-gray-600 text-white rounded px-3 py-1.5 focus:outline-none focus:border-white"
          >
            <option value="popularity">Most Popular</option>
            <option value="rating">Highest Rated</option>
            <option value="latest">Latest Release</option>
          </select>
        </div>
      </div>
      
      {loading ? (
        <div className="flex justify-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-netflixRed"></div>
        </div>
      ) : results.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-y-10 gap-x-4">
          {results.map(movie => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 text-gray-400 text-lg">
          No titles found matching your search. Try different filters or a different keyword!
        </div>
      )}
    </div>
  );
};

export default Search;
