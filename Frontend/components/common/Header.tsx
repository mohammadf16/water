
import React, { useState, useRef, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useTheme } from '../../contexts/ThemeContext';
import { LogoutIcon, ChevronDownIcon, SunIcon, MoonIcon, Bars3Icon, XCircleIcon } from './Icons';
import { Link, useLocation } from 'react-router-dom';
import siteLogo from '../../assets/logo/logo.png';

const Header: React.FC = () => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);
  
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [mobileMenuOpen]);

  const location = useLocation();
  
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);


  const navLinks = [
    { name: 'Dashboard', path: '/dashboard', for: 'Researcher'},
    { name: 'Upload History', path: '/history', for: 'Researcher'},
    { name: 'My Profile', path: '/profile', for: 'All'},
  ].filter(link => link.for === 'All' || link.for === user?.role);

  const NavLinksComponent: React.FC<{isMobile?: boolean}> = ({ isMobile }) => (
    <nav className={isMobile ? 'flex flex-col space-y-4' : 'hidden md:flex space-x-6'}>
      {navLinks.map((link) => (
        <Link
          key={link.name}
          to={link.path}
          className={`font-medium transition-colors ${
            location.pathname.startsWith(link.path)
              ? 'text-primary dark:text-primary-400' 
              : 'text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white'
          } ${isMobile ? 'text-lg p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700' : 'text-sm'}`}
        >
          {link.name}
        </Link>
      ))}
    </nav>
  );

  return (
    <>
      <header className="bg-white dark:bg-gray-800 shadow-md sticky top-0 z-40">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-8">
              <Link to={user?.role === 'Admin' ? '/admin/dashboard' : '/dashboard'} className="flex items-center space-x-2">
                <img src={siteLogo} alt="DIWA" className="h-8 w-8 object-contain" />
                <span className="text-xl font-bold text-gray-800 dark:text-white">
                  {user?.role === 'Admin' ? 'DIWA - Admin' : 'DIWA'}
                </span>
              </Link>
              <NavLinksComponent />
            </div>
            
            <div className="flex items-center space-x-2 md:space-x-4">
              <button
                onClick={toggleTheme}
                className="p-2 rounded-full text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700"
                aria-label="Toggle theme"
              >
                {theme === 'light' ? <MoonIcon className="h-5 w-5" /> : <SunIcon className="h-5 w-5" />}
              </button>
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center space-x-2 p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 focus:outline-none"
                >
                  <div className="w-8 h-8 bg-primary-100 dark:bg-primary-900/50 rounded-full flex items-center justify-center text-primary dark:text-primary-300 font-bold text-sm">
                    {user?.name.charAt(0)}
                  </div>
                  <span className="hidden md:inline text-sm font-medium text-gray-700 dark:text-gray-200">{user?.name}</span>
                  <ChevronDownIcon className={`h-4 w-4 text-gray-500 dark:text-gray-400 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} />
                </button>
                {dropdownOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-md shadow-lg py-1 ring-1 ring-black ring-opacity-5 z-50">
                    <div className="px-4 py-2 text-xs text-gray-500 dark:text-gray-400 border-b dark:border-gray-700">
                      <p className="font-semibold text-gray-700 dark:text-gray-200">{user?.name}</p>
                      <p>{user?.email}</p>
                    </div>
                    <Link
                      to="/profile"
                      className="w-full text-left flex items-center px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700"
                    >
                      Profile
                    </Link>
                    <button
                      onClick={logout}
                      className="w-full text-left flex items-center px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700"
                    >
                      <LogoutIcon className="h-4 w-4 mr-2" />
                      Logout
                    </button>
                  </div>
                )}
              </div>
              <div className="md:hidden">
                <button 
                  onClick={() => setMobileMenuOpen(true)}
                  className="p-2 rounded-md text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700"
                  aria-label="Open main menu"
                >
                  <Bars3Icon className="h-6 w-6" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>
      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 md:hidden">
              <div className="fixed inset-0 bg-black/20 backdrop-blur-sm" onClick={() => setMobileMenuOpen(false)}></div>
              <div className="fixed top-4 right-4 w-full max-w-xs bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
                  <div className="flex items-center justify-between mb-6">
                      <span className="font-bold text-lg">Menu</span>
                      <button onClick={() => setMobileMenuOpen(false)} className="p-1">
                          <XCircleIcon className="h-6 w-6 text-gray-500" />
                      </button>
                  </div>
                  <NavLinksComponent isMobile />
              </div>
          </div>
      )}
    </>
  );
};

export default Header;
