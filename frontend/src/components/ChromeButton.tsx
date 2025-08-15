import React from 'react';
import { motion } from 'framer-motion';

interface ChromeButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  type?: 'button' | 'submit';
  disabled?: boolean;
}

const ChromeButton: React.FC<ChromeButtonProps> = ({ 
  children, 
  onClick, 
  size = 'md', 
  className = '',
  type = 'button',
  disabled = false
}) => {
  const sizeClasses = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg'
  };

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      whileHover={{ scale: disabled ? 1 : 1.05, boxShadow: disabled ? undefined : '0 6px 20px rgba(0, 0, 0, 0.15)' }}
      whileTap={{ scale: disabled ? 1 : 0.95 }}
      className={`
        ${sizeClasses[size]}
        bg-chrome-button shadow-chrome
        text-gray-800 font-semibold
        rounded-lg border border-gray-300
        transition-all duration-200
        hover:shadow-lg
        active:shadow-inner
        disabled:opacity-50 disabled:cursor-not-allowed
        ${className}
      `}
      style={{
        background: disabled ? '#f0f0f0' : 'linear-gradient(145deg, #E5E5E5 0%, #C0C0C0 50%, #A8A8A8 100%)',
        textShadow: '0 1px 1px rgba(255, 255, 255, 0.8)'
      }}
    >
      {children}
    </motion.button>
  );
};

export default ChromeButton;