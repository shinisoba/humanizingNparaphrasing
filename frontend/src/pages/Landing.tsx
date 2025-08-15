import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { UserCheck, Users, Sparkles, RefreshCw, Edit3, CheckCircle } from 'lucide-react';
import ChromeButton from '../components/ChromeButton';

const Landing: React.FC = () => {
  const features = [
    {
      icon: RefreshCw,
      title: 'Humanizer',
      description: 'Transform AI-generated content into natural, human-like text',
      color: 'from-orange-400 to-yellow-400',
      link: '/humanizer'
    },
    {
      icon: Edit3,
      title: 'Paraphraser',
      description: 'Rewrite content in different styles and tones',
      color: 'from-pink-400 to-rose-400',
      link: '/paraphraser'
    },
    {
      icon: CheckCircle,
      title: 'Writing Check',
      description: 'Comprehensive grammar and structure analysis',
      color: 'from-blue-400 to-cyan-400',
      link: '/writing-check'
    },
    {
      icon: Sparkles,
      title: 'Sherbet Mode',
      description: 'All-in-one processing with magical results',
      color: 'from-purple-400 to-pink-400',
      link: '/sherbet-mode'
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <div className="flex-1 flex items-center justify-center px-4 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-6xl md:text-8xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 bg-clip-text text-transparent mb-8">
              CottonText
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 mb-12 max-w-2xl mx-auto">
              Transform your writing with AI-powered tools in a dreamy cotton candy interface
            </p>
          </motion.div>

          {/* Account Options */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-6 justify-center mb-16"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-white/30 backdrop-blur-glass rounded-2xl p-8 shadow-glass border border-white/40 max-w-sm"
            >
              <Users className="mx-auto mb-4 text-purple-600" size={48} />
              <h3 className="text-xl font-semibold mb-3 text-gray-800">Guest Account</h3>
              <p className="text-gray-600 mb-6">Quick access without data storage</p>
              <div className="space-y-2">
                <Link to="/humanizer">
                  <ChromeButton className="w-full">Start as Guest</ChromeButton>
                </Link>
              </div>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-white/30 backdrop-blur-glass rounded-2xl p-8 shadow-glass border border-white/40 max-w-sm"
            >
              <UserCheck className="mx-auto mb-4 text-pink-600" size={48} />
              <h3 className="text-xl font-semibold mb-3 text-gray-800">Authentication</h3>
              <p className="text-gray-600 mb-6">Save your work with MongoDB storage</p>
              <div className="space-y-2">
                <ChromeButton className="w-full">Sign Up</ChromeButton>
                <ChromeButton className="w-full bg-transparent border-2 border-chrome-medium">Login</ChromeButton>
              </div>
            </motion.div>
          </motion.div>

          {/* Features Grid */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {features.map((feature, index) => (
              <Link key={feature.title} to={feature.link}>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 * index }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="bg-white/20 backdrop-blur-glass rounded-xl p-6 shadow-glass border border-white/30 hover:shadow-cotton transition-all duration-300"
                >
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 mx-auto`}>
                    <feature.icon className="text-white" size={24} />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">{feature.title}</h3>
                  <p className="text-gray-600 text-sm">{feature.description}</p>
                </motion.div>
              </Link>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="py-8 text-center text-gray-600"
      >
        <p>&copy; 2025 CottonText. Made with ❤️ and cotton candy dreams.</p>
      </motion.footer>
    </div>
  );
};

export default Landing;