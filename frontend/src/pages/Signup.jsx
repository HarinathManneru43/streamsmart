import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Signup = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { signup } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await signup(name, email, password);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to sign up');
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-black/50">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://assets.nflxext.com/ffe/siteui/vlv3/f841d4c7-10e1-40af-bcae-07a3f8dc141a/f6d7434e-d6de-4185-a6d4-c77a2d08737b/US-en-20220502-popsignuptwoweeks-perspective_alpha_website_medium.jpg" 
          alt="background" 
          className="w-full h-full object-cover opacity-50"
        />
      </div>
      
      <div className="relative z-10 bg-black/80 p-12 rounded-md w-full max-w-md">
        <h2 className="text-3xl font-bold mb-8 text-white">Sign Up</h2>
        
        {error && <div className="bg-netflixRed text-white p-3 rounded mb-4 text-sm">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <input 
              type="text" 
              placeholder="Full Name" 
              className="w-full bg-[#333] text-white px-4 py-3 rounded focus:outline-none focus:bg-[#454545] transition"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          <div>
            <input 
              type="email" 
              placeholder="Email address" 
              className="w-full bg-[#333] text-white px-4 py-3 rounded focus:outline-none focus:bg-[#454545] transition"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div>
            <input 
              type="password" 
              placeholder="Password" 
              className="w-full bg-[#333] text-white px-4 py-3 rounded focus:outline-none focus:bg-[#454545] transition"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="w-full bg-netflixRed text-white py-3 rounded font-bold hover:bg-red-700 transition">
            Sign Up
          </button>
        </form>

        <div className="mt-8 text-gray-400">
          Already have an account? <Link to="/login" className="text-white hover:underline">Sign in now</Link>.
        </div>
      </div>
    </div>
  );
};

export default Signup;
