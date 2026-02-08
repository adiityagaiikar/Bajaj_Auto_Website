import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Menu, X, User, LogOut } from 'lucide-react';
import { useState } from 'react';
import { clsx } from 'clsx';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/scooters', label: 'Scooters' },
  { to: '/test-ride', label: 'Test Ride' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const { isAuthenticated, logout, isAdmin } = useAuth();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const handleNavClick = () => setMobileMenuOpen(false);

  return (
    <header
      className="bg-background border-b border-border sticky top-0 z-50 shadow-sm"
      role="banner"
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link
            to="/"
            className="flex items-center space-x-2 transition-opacity hover:opacity-90"
            aria-label="Ramani Bajaj - Home"
          >
            <div className="bg-primary text-primary-foreground px-3 py-1 rounded font-bold text-xl">
              RB
            </div>
            <div className="hidden sm:block">
              <span className="font-bold text-lg text-foreground block">Ramani Bajaj</span>
              <span className="text-2xs text-muted-foreground">Gondia, Maharashtra</span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center space-x-6" aria-label="Main navigation">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={clsx(
                  'text-muted-foreground hover:text-primary font-medium transition-colors duration-200'
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center space-x-3">
            {isAuthenticated ? (
              <>
                <Link to="/dashboard" onClick={handleNavClick}>
                  <Button variant="ghost" size="sm" aria-label="User dashboard">
                    <User className="w-4 h-4 mr-2" aria-hidden />
                    Dashboard
                  </Button>
                </Link>
                {isAdmin && (
                  <Link to="/admin/dashboard">
                    <Button variant="outline" size="sm" aria-label="Admin dashboard">
                      Admin
                    </Button>
                  </Link>
                )}
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleLogout}
                  aria-label="Log out"
                >
                  <LogOut className="w-4 h-4 mr-2" aria-hidden />
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Link to="/login">
                  <Button variant="ghost" size="sm">
                    Login
                  </Button>
                </Link>
                <Link to="/register">
                  <Button size="sm">Register</Button>
                </Link>
              </>
            )}
          </div>

          <button
            type="button"
            className="md:hidden p-2 rounded-md hover:bg-muted transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" aria-hidden />
            ) : (
              <Menu className="w-6 h-6" aria-hidden />
            )}
          </button>
        </div>

        <div
          id="mobile-menu"
          className={clsx(
            'md:hidden overflow-hidden transition-all duration-250',
            mobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
          )}
        >
          <nav
            className="py-4 border-t border-border flex flex-col space-y-2"
            aria-label="Mobile navigation"
          >
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={handleNavClick}
                className="text-muted-foreground hover:text-primary font-medium py-2 transition-colors"
              >
                {link.label}
              </Link>
            ))}
            {isAuthenticated ? (
              <>
                <Link
                  to="/dashboard"
                  onClick={handleNavClick}
                  className="text-muted-foreground hover:text-primary font-medium py-2"
                >
                  Dashboard
                </Link>
                {isAdmin && (
                  <Link
                    to="/admin/dashboard"
                    onClick={handleNavClick}
                    className="text-muted-foreground hover:text-primary font-medium py-2"
                  >
                    Admin
                  </Link>
                )}
                <button
                  type="button"
                  onClick={() => {
                    handleNavClick();
                    handleLogout();
                  }}
                  className="text-left text-muted-foreground hover:text-primary font-medium py-2"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={handleNavClick}
                  className="text-muted-foreground hover:text-primary font-medium py-2"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  onClick={handleNavClick}
                  className="text-muted-foreground hover:text-primary font-medium py-2"
                >
                  Register
                </Link>
              </>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
}
