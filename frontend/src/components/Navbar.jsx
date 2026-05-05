import React, { useContext, useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Search, User, LogOut } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${searchQuery}`);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-netflixDark shadow-md' : 'bg-gradient-to-b from-black/80 to-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-8">
            <Link to="/" className="text-netflixRed text-2xl font-bold tracking-wider">
              StreamSmart
            </Link>
            <div className="flex gap-4 text-sm">
              <Link to="/" className="hover:text-gray-300 transition hidden sm:block">Home</Link>
              <Link to="/movies" className="hover:text-gray-300 transition">Movies</Link>
              {user && <Link to="/profile" className="hover:text-gray-300 transition hidden sm:block">My List</Link>}
            </div>
          </div>

          <div className="flex items-center gap-4 sm:gap-6">
            <form onSubmit={handleSearch} className="relative">
              <input
                type="text"
                placeholder="Titles, people, genres"
                className="bg-black/40 border border-gray-600 text-sm rounded-full py-1 px-4 pl-10 focus:outline-none focus:border-white transition-all w-64 text-white placeholder-gray-400"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <Search className="absolute left-3 top-1.5 w-4 h-4 text-gray-400" />
            </form>

            {user ? (
              <div className="flex items-center gap-4">
                <Link to="/profile" className="hover:text-gray-300 transition">
                  <User className="w-5 h-5" />
                </Link>
                <button onClick={handleLogout} className="hover:text-gray-300 transition">
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-4">
                <Link to="/login" className="hover:text-gray-300 transition">Sign In</Link>
                <Link to="/signup" className="bg-netflixRed hover:bg-red-700 px-4 py-1 rounded transition">Sign Up</Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
