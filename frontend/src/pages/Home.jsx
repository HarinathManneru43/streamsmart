import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../services/api';
import MovieCard from '../components/MovieCard';
import { Play, Info } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  const { user } = useContext(AuthContext);
  const [trending, setTrending] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [actionMovies, setActionMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        setLoading(true);
        // Fetch trending
        const trendingRes = await api.get('/movies?limit=10');
        setTrending(trendingRes.data.movies || []);

        // Fetch action movies
        const actionRes = await api.get('/movies?genre=Action&limit=10');
        setActionMovies(actionRes.data.movies || []);

        // Fetch recommendations if logged in
        if (user) {
          const recRes = await api.get('/recommendations');
          setRecommendations(recRes.data || []);
        }
      } catch (error) {
        console.error('Error fetching home data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchHomeData();
  }, [user]);

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center"><div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-netflixRed"></div></div>;
  }

  const heroMovie = trending.length > 0 ? trending[0] : null;

  return (
    <div className="pb-20">
      {/* Hero Section */}
      {heroMovie && (
        <div className="relative h-[70vh] w-full">
          <div className="absolute inset-0">
            <img src={heroMovie.thumbnail_url} alt={heroMovie.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-netflixDark via-transparent to-transparent" />
          </div>
          
          <div className="absolute bottom-1/4 left-4 md:left-12 lg:left-24 max-w-2xl">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">{heroMovie.title}</h1>
            <p className="text-gray-300 mb-6 line-clamp-3 text-lg">{heroMovie.description}</p>
            <div className="flex gap-4">
              <Link to={`/movie/${heroMovie.id}`} className="bg-white text-black px-6 py-2 rounded font-semibold flex items-center gap-2 hover:bg-gray-300 transition">
                <Play className="w-5 h-5 fill-current" /> Play
              </Link>
              <Link to={`/movie/${heroMovie.id}`} className="bg-gray-500/70 text-white px-6 py-2 rounded font-semibold flex items-center gap-2 hover:bg-gray-500/90 transition">
                <Info className="w-5 h-5" /> More Info
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Movie Rows */}
      <div className="px-4 md:px-12 lg:px-24 -mt-16 relative z-10 space-y-12">
        
        {trending.length === 0 && actionMovies.length === 0 && !heroMovie && (
          <div className="text-center py-20 mt-20">
            <h2 className="text-3xl text-netflixRed font-bold mb-4">Cannot Connect to Server</h2>
            <p className="text-gray-400 max-w-lg mx-auto">
              We couldn't load any movies. This usually means the backend server or the database is not running. 
              Please ensure you have set up your XAMPP MySQL and started the backend API.
            </p>
          </div>
        )}

        {user && recommendations.length > 0 && (
          <section>
            <h2 className="text-2xl font-semibold mb-4 text-white">Recommended for You</h2>
            <div className="flex gap-4 overflow-x-auto hide-scrollbar pb-4">
              {recommendations.map(movie => (
                <div key={movie.id} className="min-w-[200px] md:min-w-[250px]">
                  <MovieCard movie={movie} />
                </div>
              ))}
            </div>
          </section>
        )}

        {trending.length > 0 && (
          <section>
            <h2 className="text-2xl font-semibold mb-4 text-white">Trending Now</h2>
            <div className="flex gap-4 overflow-x-auto hide-scrollbar pb-4">
              {trending.map(movie => (
                <div key={movie.id} className="min-w-[200px] md:min-w-[250px]">
                  <MovieCard movie={movie} />
                </div>
              ))}
            </div>
          </section>
        )}

        {actionMovies.length > 0 && (
          <section>
            <h2 className="text-2xl font-semibold mb-4 text-white">Action & Adventure</h2>
            <div className="flex gap-4 overflow-x-auto hide-scrollbar pb-4">
              {actionMovies.map(movie => (
                <div key={movie.id} className="min-w-[200px] md:min-w-[250px]">
                  <MovieCard movie={movie} />
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default Home;
