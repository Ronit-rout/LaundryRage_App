import React from 'react';
import { WashingMachine, MapPin, Phone, Mail, Instagram, ArrowUpRight, Smartphone, Download, Twitter, Facebook } from 'lucide-react';
import { Link } from 'react-router-dom';

const PLAY_STORE_LINK = 'https://play.google.com/store/search?q=laundryrage&c=apps&hl=en_IN';
const APP_STORE_LINK = 'https://apps.apple.com/in/app/laundryrage/id6747644693';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="site-footer" className="relative overflow-hidden text-gray-900"
      style={{ background: 'linear-gradient(180deg, #FACC15 0%, #F59E0B 100%)' }}>
      
      {/* Decorative */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-yellow-300/30 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-[100px]" />

      {/* Download App Bar */}
      <div className="relative z-10 border-b border-yellow-500/30">
        <div className="container mx-auto px-6 md:px-12 py-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gray-900 rounded-2xl flex items-center justify-center shadow-lg">
              <Smartphone className="w-6 h-6 text-yellow-400" />
            </div>
            <div>
              <h3 className="text-lg font-extrabold text-gray-900 font-display">Download the LaundryRage App</h3>
              <p className="text-sm font-medium text-gray-800/70">Get 20% off your first order</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <a
              href={PLAY_STORE_LINK}
              target="_blank"
              rel="noopener noreferrer"
              id="footer-android-button"
              className="inline-flex items-center gap-2 bg-gray-900 text-yellow-400 px-5 py-3 rounded-xl font-bold text-sm transition-all duration-300 hover:bg-gray-800 hover:scale-105 shadow-lg"
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" fill="none">
                <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92z" fill="#4285F4"/>
                <path d="M17.727 8.273L5.504.632A1.002 1.002 0 0 0 3.609 1.814L13.792 12l3.935-3.727z" fill="#EA4335"/>
                <path d="M3.609 22.186A1.002 1.002 0 0 0 5.504 23.368l12.223-7.641-3.935-3.727L3.609 22.186z" fill="#34A853"/>
                <path d="M21.188 10.634l-3.46-2.361-3.936 3.727 3.935 3.727 3.461-2.361a1.249 1.249 0 0 0 0-2.132z" fill="#FBBC04"/>
              </svg>
              Google Play
            </a>
            <a
              href={APP_STORE_LINK}
              target="_blank"
              rel="noopener noreferrer"
              id="footer-ios-button"
              className="inline-flex items-center gap-2 bg-gray-900 text-white px-5 py-3 rounded-xl font-bold text-sm transition-all duration-300 hover:bg-gray-800 hover:scale-105 shadow-lg"
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" fill="currentColor">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
              </svg>
              App Store
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="container mx-auto px-6 md:px-12 pt-12 pb-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2 mb-5 group" onClick={scrollToTop}>
              <img src="/logo-new.png" alt="LaundryRage Logo" className="h-24 w-auto object-contain mb-1" />
            </Link>
            <p className="text-sm font-medium text-gray-800/80 mb-5 leading-relaxed">
              India's Premium Laundry App. We handle your clothes with absolute care,
              delivering crisp freshness to your doorstep.
            </p>
            <div className="flex gap-2">
              {[
                { icon: <Facebook size={16} />, label: 'Facebook', href: '#' },
                { icon: <Twitter size={16} />, label: 'Twitter', href: '#' },
                { icon: <Instagram size={16} />, label: 'Instagram', href: 'https://www.instagram.com/laundryrage/?hl=en' }
              ].map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  target={social.href !== '#' ? '_blank' : undefined}
                  rel={social.href !== '#' ? 'noopener noreferrer' : undefined}
                  aria-label={social.label}
                  className="w-9 h-9 rounded-xl bg-gray-900 flex items-center justify-center text-yellow-400 hover:text-white hover:bg-gray-800 transition-all duration-300 shadow-md hover:-translate-y-0.5"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-extrabold text-gray-900 mb-5 tracking-widest uppercase">Quick Links</h4>
            <ul className="space-y-2.5">
              {[
                { name: 'Home', path: '/' },
                { name: 'Services', path: '/services' },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    onClick={scrollToTop}
                    className="text-sm text-gray-800/80 hover:text-gray-900 transition-colors flex items-center gap-2 group font-medium"
                  >
                    <span className="w-1 h-1 rounded-full bg-gray-900/60 group-hover:w-2 transition-all" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Services */}
          <div>
            <h4 className="text-xs font-extrabold text-gray-900 mb-5 tracking-widest uppercase">Our Services</h4>
            <ul className="space-y-2.5">
              {['Wash & Fold', 'Dry Cleaning', 'Steam Ironing', 'Shoe Cleaning', 'Curtain Care'].map((link) => (
                <li key={link}>
                  <Link
                    to="/services"
                    onClick={scrollToTop}
                    className="text-sm text-gray-800/80 hover:text-gray-900 transition-colors flex items-center gap-2 group font-medium"
                  >
                    <span className="w-1 h-1 rounded-full bg-gray-900/60 group-hover:w-2 transition-all" />
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs font-extrabold text-gray-900 mb-5 tracking-widest uppercase">Contact</h4>
            <ul className="space-y-2.5">
              <li className="flex gap-2.5 items-start">
                <MapPin className="text-gray-900 shrink-0 mt-0.5 w-4 h-4" />
                <span className="text-sm text-gray-800/80 font-medium">Jagamara, Bhubaneswar, Odisha</span>
              </li>
              <li className="flex gap-2.5 items-center">
                <Phone className="text-gray-900 shrink-0 w-4 h-4" />
                <span className="text-sm text-gray-800/80 font-medium">+91 9937032631</span>
              </li>
              <li className="flex gap-2.5 items-center">
                <Mail className="text-gray-900 shrink-0 w-4 h-4" />
                <span className="text-sm text-gray-800/80 font-medium">support@laundryrage.com</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-yellow-500/30 relative z-10">
        <div className="container mx-auto px-6 md:px-12 py-5 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-gray-800/70 font-medium text-xs">
            © 2026 LaundryRage. All rights reserved.
          </p>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-xs font-bold text-gray-800/70 hover:text-gray-900 transition-colors group"
          >
            Back to Top
            <ArrowUpRight className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  );
}
