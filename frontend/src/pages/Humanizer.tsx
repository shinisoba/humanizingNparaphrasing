import React, { useState } from 'react';
import { motion } from 'framer-motion';
import InputWindow from '../components/InputWindow';
import OutputWindow from '../components/OutputWindow';
import ChromeButton from '../components/ChromeButton';

const Humanizer: React.FC = () => {
  const [inputText, setInputText] = useState('');
  const [outputText, setOutputText] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const handleHumanize = async () => {
    if (!inputText.trim()) return;
    
    setIsProcessing(true);
    
    // Simulate processing time
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Mock humanization - in real app, this would call an API
    const humanizedText = inputText
      .replace(/\b(very|extremely|highly)\s+/gi, '')
      .replace(/\bAI\b/gi, 'artificial intelligence')
      .replace(/\b(generate|created|produced)\b/gi, match => {
        const alternatives = ['crafted', 'wrote', 'made'];
        return alternatives[Math.floor(Math.random() * alternatives.length)];
      })
      .replace(/\b(utilize|utilize)\b/gi, 'use')
      .replace(/\b(numerous|multiple)\b/gi, 'many')
      + '\n\n[Note: This is a demo. Real humanization would use advanced AI models.]';
    
    setOutputText(humanizedText);
    setIsProcessing(false);
  };

  return (
    <div className="min-h-screen bg-humanizer-gradient p-4 pt-24">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-bold text-white mb-4 drop-shadow-lg">
            Humanizer
          </h1>
          <p className="text-xl text-orange-100 max-w-2xl mx-auto">
            Transform AI-generated content into natural, human-like text that flows beautifully
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <InputWindow
            placeholder="Paste your AI-generated content here to humanize it..."
            onTextChange={setInputText}
            showUpload={true}
            showVoice={true}
          />
          
          <OutputWindow
            content={outputText}
            title="Humanized Content"
            isLoading={isProcessing}
          />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-center mt-8"
        >
          <ChromeButton
            onClick={handleHumanize}
            size="lg"
            disabled={!inputText.trim() || isProcessing}
            className="shadow-2xl"
          >
            {isProcessing ? 'Humanizing...' : 'Humanize!'}
          </ChromeButton>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-12 bg-white/20 backdrop-blur-glass rounded-xl p-6 shadow-glass"
        >
          <h3 className="text-lg font-semibold text-gray-800 mb-4">How it works:</h3>
          <ul className="text-gray-700 space-y-2">
            <li>• Removes robotic and overly formal language</li>
            <li>• Adds natural conversational flow</li>
            <li>• Maintains original meaning and context</li>
            <li>• Perfect for making AI content feel authentic</li>
          </ul>
        </motion.div>
      </div>
    </div>
  );
};

export default Humanizer;