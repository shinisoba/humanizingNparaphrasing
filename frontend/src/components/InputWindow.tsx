import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Upload, Mic, FileText, Square } from 'lucide-react';
import ChromeButton from './ChromeButton';

interface InputWindowProps {
  placeholder?: string;
  onTextChange?: (text: string) => void;
  showUpload?: boolean;
  showVoice?: boolean;
  className?: string;
}

const InputWindow: React.FC<InputWindowProps> = ({
  placeholder = "Paste your content here...",
  onTextChange,
  showUpload = true,
  showVoice = true,
  className = ""
}) => {
  const [text, setText] = useState('');
  const [isRecording, setIsRecording] = useState(false);

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newText = e.target.value;
    setText(newText);
    onTextChange?.(newText);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const content = event.target?.result as string;
        setText(content);
        onTextChange?.(content);
      };
      reader.readAsText(file);
    }
  };

  const toggleRecording = () => {
    setIsRecording(!isRecording);
    // Voice recording functionality would be implemented here
    if (!isRecording) {
      console.log('Starting voice recording...');
    } else {
      console.log('Stopping voice recording...');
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
            Input Content
          </h3>
          <div className="flex space-x-2">
            {showUpload && (
              <label className="cursor-pointer">
                <input
                  type="file"
                  accept=".txt,.doc,.docx,.pdf"
                  onChange={handleFileUpload}
                  className="hidden"
                />
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-2 bg-white/30 hover:bg-white/40 rounded-lg transition-colors"
                >
                  <Upload size={20} className="text-gray-700" />
                </motion.div>
              </label>
            )}
            
            {showVoice && (
              <motion.button
                onClick={toggleRecording}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`p-2 rounded-lg transition-colors ${
                  isRecording 
                    ? 'bg-red-500 hover:bg-red-600 text-white animate-pulse' 
                    : 'bg-white/30 hover:bg-white/40 text-gray-700'
                }`}
              >
                {isRecording ? <Square size={20} /> : <Mic size={20} />}
              </motion.button>
            )}
          </div>
        </div>

        <textarea
          value={text}
          onChange={handleTextChange}
          placeholder={placeholder}
          rows={8}
          className="w-full p-4 bg-white/50 rounded-lg border border-white/30 focus:border-purple-400 focus:ring-2 focus:ring-purple-200 focus:outline-none transition-all resize-none"
        />

        <div className="text-sm text-gray-600">
          {text.length} characters • {text.split(/\s+/).filter(Boolean).length} words
        </div>
      </div>
    </motion.div>
  );
};

export default InputWindow;