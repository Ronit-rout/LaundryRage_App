import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Download } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const PLAY_STORE_LINK = 'https://play.google.com/store/search?q=laundryrage&c=apps&hl=en_IN';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' }
  ];

  return (
    <nav
      id="main-navbar"
      className={`fixed w-full z-50 transition-all duration-500 ${
        isScrolled
          ? 'py-4'
          : 'py-8'
      }`}
      style={{
        background: isScrolled
          ? 'rgba(255,255,255,0.85)'
          : 'transparent',
        backdropFilter: isScrolled ? 'blur(20px) saturate(180%)' : 'none',
        boxShadow: isScrolled ? '0 1px 3px rgba(0,0,0,0.05), 0 8px 24px rgba(0,0,0,0.04)' : 'none',
        borderBottom: isScrolled ? '1px solid rgba(229,231,235,0.5)' : 'none'
      }}
    >
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 group" id="nav-logo">
          <img src="/logo-new.png" alt="LaundryRage Logo" className="h-20 md:h-32 w-auto object-contain transform group-hover:scale-105 transition-all duration-300" style={{ imageRendering: 'auto' }} />
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1 font-display">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              id={`nav-link-${link.name.toLowerCase()}`}
              className={`relative px-5 py-2.5 rounded-xl transition-all duration-300 text-sm font-semibold ${
                location.pathname === link.path
                  ? 'text-gray-900 bg-gray-100/80'
                  : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              {link.name}
            </Link>
          ))}

          {/* Download CTA */}
          <a
            href={PLAY_STORE_LINK}
            target="_blank"
            rel="noopener noreferrer"
            id="nav-download-app"
            className="ml-3 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm text-gray-900 transition-all duration-300 hover:scale-105"
            style={{
              background: 'linear-gradient(135deg, #FACC15, #F59E0B)',
              boxShadow: '0 2px 8px rgba(250,204,21,0.3)'
            }}
          >
            <Download className="w-4 h-4" />
            Get App
          </a>
        </div>

        {/* Mobile Nav Toggle */}
        <button
          id="mobile-menu-toggle"
          className="md:hidden p-2.5 rounded-xl text-gray-700 hover:bg-gray-100 transition-colors"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="absolute top-full left-0 w-full bg-white/98 backdrop-blur-xl border-t border-gray-100 p-6 flex flex-col gap-2 md:hidden shadow-2xl overflow-hidden"
          >
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`text-base font-semibold p-3.5 rounded-xl transition-all ${
                  location.pathname === link.path
                    ? 'bg-yellow-50 text-yellow-700 border border-yellow-200'
                    : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                {link.name}
              </Link>
            ))}

            <a
              href={PLAY_STORE_LINK}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsMobileMenuOpen(false)}
              className="mt-3 text-center py-3.5 rounded-xl font-bold text-gray-900 text-sm"
              style={{
                background: 'linear-gradient(135deg, #FACC15, #F59E0B)',
                boxShadow: '0 2px 8px rgba(250,204,21,0.3)'
              }}
            >
              <Download className="w-4 h-4 inline mr-2" />
              Download App
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
