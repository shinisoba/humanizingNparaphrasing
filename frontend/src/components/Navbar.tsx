import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, RefreshCw, Edit3, CheckCircle, Sparkles, ExternalLink } from 'lucide-react';

const Navbar: React.FC = () => {
  const location = useLocation();

  const navItems = [
    { path: '/', name: 'Home', icon: Home },
    { path: '/humanizer', name: 'Humanizer', icon: RefreshCw },
    { path: '/paraphraser', name: 'Paraphraser', icon: Edit3 },
    { path: '/writing-check', name: 'Writing Check', icon: CheckCircle },
    { path: '/sherbet-mode', name: 'Sherbet Mode', icon: Sparkles },
  ];

  return (
    <nav className="backdrop-blur-glass bg-white/30 shadow-glass border-b border-white/20 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent"
            >
              CottonText
            </motion.div>
          </Link>

          <div className="hidden md:flex items-center space-x-4">
            {navItems.map(({ path, name, icon: Icon }) => (
              <Link key={path} to={path}>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-all ${
                    location.pathname === path
                      ? 'bg-white/40 text-purple-700 shadow-cotton'
                      : 'text-gray-700 hover:bg-white/20'
                  }`}
                >
                  <Icon size={18} />
                  <span className="font-medium">{name}</span>
                </motion.div>
              </Link>
            ))}
            
            <motion.a
              href="https://quillbot.com"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center space-x-2 px-4 py-2 bg-chrome-button shadow-chrome rounded-lg text-gray-800 hover:shadow-lg transition-all duration-200"
            >
              <ExternalLink size={16} />
              <span className="font-medium">QuillBot</span>
            </motion.a>
          </div>

          {/* Mobile menu */}
          <div className="md:hidden">
            <div className="dropdown dropdown-end">
              <label tabIndex={0} className="btn btn-ghost">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </label>
              <ul tabIndex={0} className="dropdown-content menu p-2 shadow-glass bg-white/90 backdrop-blur-glass rounded-box w-52 mt-4">
                {navItems.map(({ path, name, icon: Icon }) => (
                  <li key={path}>
                    <Link to={path} className="flex items-center space-x-2">
                      <Icon size={18} />
                      <span>{name}</span>
                    </Link>
                  </li>
                ))}
                <li>
                  <a href="https://quillbot.com" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2">
                    <ExternalLink size={16} />
                    <span>QuillBot</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;