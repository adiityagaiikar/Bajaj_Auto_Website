import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Button } from './ui/button';
import { Menu, X, User, LogOut } from 'lucide-react';
import { useState } from 'react';

const Header = () => {
  const { isAuthenticated, user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="bg-primary text-white px-3 py-1 rounded font-bold text-xl">
              RB
            </div>
            <div className="hidden sm:block">
              <div className="font-bold text-lg text-gray-900">Ramani Bajaj</div>
              <div className="text-xs text-gray-600">Gondia, Maharashtra</div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <Link to="/" className="text-gray-700 hover:text-primary font-medium transition">
              Home
            </Link>
            <Link to="/scooters" className="text-gray-700 hover:text-primary font-medium transition">
              Scooters
            </Link>
            <Link to="/test-ride" className="text-gray-700 hover:text-primary font-medium transition">
              Test Ride
            </Link>
            <Link to="/about" className="text-gray-700 hover:text-primary font-medium transition">
              About
            </Link>
            <Link to="/contact" className="text-gray-700 hover:text-primary font-medium transition">
              Contact
            </Link>
          </nav>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            {isAuthenticated ? (
              <>
                <Link to="/dashboard">
                  <Button variant="ghost" size="sm">
                    <User className="w-4 h-4 mr-2" />
                    Dashboard
                  </Button>
                </Link>
                {isAdmin && (
                  <Link to="/admin/dashboard">
                    <Button variant="outline" size="sm">
                      Admin
                    </Button>
                  </Link>
                )}
                <Button variant="ghost" size="sm" onClick={handleLogout}>
                  <LogOut className="w-4 h-4 mr-2" />
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Link to="/login">
                  <Button variant="ghost" size="sm">Login</Button>
                </Link>
                <Link to="/register">
                  <Button size="sm">Register</Button>
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <nav className="flex flex-col space-y-4">
              <Link to="/" className="text-gray-700 hover:text-primary font-medium">Home</Link>
              <Link to="/scooters" className="text-gray-700 hover:text-primary font-medium">Scooters</Link>
              <Link to="/test-ride" className="text-gray-700 hover:text-primary font-medium">Test Ride</Link>
              <Link to="/about" className="text-gray-700 hover:text-primary font-medium">About</Link>
              <Link to="/contact" className="text-gray-700 hover:text-primary font-medium">Contact</Link>
              {isAuthenticated ? (
                <>
                  <Link to="/dashboard" className="text-gray-700 hover:text-primary font-medium">Dashboard</Link>
                  {isAdmin && (
                    <Link to="/admin/dashboard" className="text-gray-700 hover:text-primary font-medium">Admin</Link>
                  )}
                  <button onClick={handleLogout} className="text-left text-gray-700 hover:text-primary font-medium">
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="text-gray-700 hover:text-primary font-medium">Login</Link>
                  <Link to="/register" className="text-gray-700 hover:text-primary font-medium">Register</Link>
                </>
              )}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;

