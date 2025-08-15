import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Copy, Check, FileText } from 'lucide-react';

interface OutputWindowProps {
  content: string;
  title?: string;
  className?: string;
  isLoading?: boolean;
}

const OutputWindow: React.FC<OutputWindowProps> = ({
  content,
  title = "Output",
  className = "",
  isLoading = false
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`bg-white/20 backdrop-blur-glass rounded-xl p-6 shadow-glass border border-white/30 ${className}`}
    >
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-800 flex items-center">
            <FileText className="mr-2" size={20} />
            {title}
          </h3>
          
          {content && (
            <motion.button
              onClick={handleCopy}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="p-2 bg-white/30 hover:bg-white/40 rounded-lg transition-colors flex items-center space-x-1"
            >
              {copied ? (
                <>
                  <Check size={16} className="text-green-600" />
                  <span className="text-sm text-green-600">Copied!</span>
                </>
              ) : (
                <>
                  <Copy size={16} className="text-gray-700" />
                  <span className="text-sm text-gray-700">Copy</span>
                </>
              )}
            </motion.button>
          )}
        </div>

        <div className="min-h-[200px] p-4 bg-white/50 rounded-lg border border-white/30">
          {isLoading ? (
            <div className="flex items-center justify-center h-full">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                className="w-8 h-8 border-4 border-purple-400 border-t-transparent rounded-full"
              />
            </div>
          ) : content ? (
            <div className="whitespace-pre-wrap text-gray-800 leading-relaxed">
              {content}
            </div>
          ) : (
            <div className="text-gray-500 italic flex items-center justify-center h-full">
              Your processed content will appear here...
            </div>
          )}
        </div>

        {content && !isLoading && (
          <div className="text-sm text-gray-600">
            {content.length} characters • {content.split(/\s+/).filter(Boolean).length} words
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default OutputWindow;