import React from 'react';
import { Link } from 'react-router-dom';
import { Play, Plus } from 'lucide-react';
import api from '../services/api';

const MovieCard = ({ movie }) => {
  const handleAddToFavorites = async (e) => {
    e.preventDefault();
    try {
      await api.post('/user/favorites', { movieId: movie.id });
      // We could add a toast notification here
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <Link to={`/movie/${movie.id}`} className="group relative block w-full h-40 sm:h-48 md:h-56 lg:h-64 rounded-md overflow-hidden transition-transform duration-300 hover:scale-105 hover:z-10">
      <img 
        src={movie.thumbnail_url} 
        alt={movie.title} 
        className="w-full h-full object-cover"
        loading="lazy"
      />
      
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
        <h3 className="text-white font-bold text-sm md:text-base truncate">{movie.title}</h3>
        
        <div className="flex items-center gap-2 mt-2">
          <span className="text-green-400 text-xs font-semibold">{movie.rating} Rating</span>
          <span className="text-gray-300 text-xs">{movie.release_year}</span>
        </div>
        
        <div className="flex items-center gap-2 mt-3">
          <button className="bg-white text-black p-1.5 rounded-full hover:bg-gray-300 transition flex items-center justify-center">
            <Play className="w-4 h-4 fill-current" />
          </button>
          <button 
            onClick={handleAddToFavorites}
            className="border-2 border-gray-400 text-white p-1.5 rounded-full hover:border-white transition flex items-center justify-center"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </div>
    </Link>
  );
};

export default MovieCard;
