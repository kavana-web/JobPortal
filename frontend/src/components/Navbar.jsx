import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="bg-primary text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold">
          JobPortal
        </Link>

        {/* Mobile menu button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden flex flex-col gap-1"
        >
          <div className="w-6 h-0.5 bg-white"></div>
          <div className="w-6 h-0.5 bg-white"></div>
          <div className="w-6 h-0.5 bg-white"></div>
        </button>

        {/* Navigation Links */}
        <div className={`${menuOpen ? 'flex' : 'hidden'} md:flex flex-col md:flex-row gap-4 absolute md:static top-16 left-0 right-0 bg-primary md:bg-transparent p-4 md:p-0`}>
          <Link to="/" className="hover:text-accent transition">
            Home
          </Link>
          <Link to="/jobs" className="hover:text-accent transition">
            Jobs
          </Link>

          {user ? (
            <>
              {user.role === 'employer' && (
                <Link to="/post-job" className="hover:text-accent transition">
                  Post Job
                </Link>
              )}
              {user.role === 'job_seeker' && (
                <Link to="/my-applications" className="hover:text-accent transition">
                  My Applications
                </Link>
              )}
              {user.role === 'employer' && (
                <Link to="/applications" className="hover:text-accent transition">
                  Applications
                </Link>
              )}
              <Link to="/profile" className="hover:text-accent transition">
                Profile
              </Link>
              <button
                onClick={handleLogout}
                className="bg-accent text-primary px-4 py-2 rounded hover:bg-yellow-400 transition"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="hover:text-accent transition">
                Login
              </Link>
              <Link
                to="/register"
                className="bg-accent text-primary px-4 py-2 rounded hover:bg-yellow-400 transition"
              >
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
