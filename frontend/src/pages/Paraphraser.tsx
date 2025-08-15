import React, { useState } from 'react';
import { motion } from 'framer-motion';
import InputWindow from '../components/InputWindow';
import OutputWindow from '../components/OutputWindow';
import ChromeButton from '../components/ChromeButton';

const Paraphraser: React.FC = () => {
  const [inputText, setInputText] = useState('');
  const [outputText, setOutputText] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [selectedStyle, setSelectedStyle] = useState('casual');

  const paraphraseStyles = [
    { value: 'shorten', label: 'Shorten', description: 'Make it concise' },
    { value: 'formal', label: 'Formal', description: 'Professional tone' },
    { value: 'casual', label: 'Casual', description: 'Relaxed and friendly' },
    { value: 'funny', label: 'Funny', description: 'Add humor' },
    { value: 'genz', label: 'GenZ', description: 'Modern slang' }
  ];

  const handleParaphrase = async () => {
    if (!inputText.trim()) return;
    
    setIsProcessing(true);
    
    // Simulate processing time
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Mock paraphrasing based on style - in real app, this would call an API
    let paraphrasedText = inputText;
    
    switch (selectedStyle) {
      case 'shorten':
        paraphrasedText = inputText.split('.').slice(0, Math.ceil(inputText.split('.').length / 2)).join('.') + '.';
        break;
      case 'formal':
        paraphrasedText = inputText
          .replace(/\bcan't\b/gi, 'cannot')
          .replace(/\bdon't\b/gi, 'do not')
          .replace(/\bwon't\b/gi, 'will not')
          .replace(/\bokay\b/gi, 'acceptable');
        break;
      case 'casual':
        paraphrasedText = inputText
          .replace(/\bcannot\b/gi, "can't")
          .replace(/\bdo not\b/gi, "don't")
          .replace(/\bwill not\b/gi, "won't");
        break;
      case 'funny':
        paraphrasedText = inputText + ' 😄 (Now with 100% more fun!)';
        break;
      case 'genz':
        paraphrasedText = inputText
          .replace(/\bvery good\b/gi, 'fire')
          .replace(/\bgood\b/gi, 'solid')
          .replace(/\bbad\b/gi, 'mid')
          .replace(/\bcool\b/gi, 'based');
        break;
    }
    
    paraphrasedText += '\n\n[Note: This is a demo. Real paraphrasing would use advanced AI models.]';
    
    setOutputText(paraphrasedText);
    setIsProcessing(false);
  };

  return (
    <div className="min-h-screen bg-paraphraser-gradient p-4 pt-24">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-bold text-white mb-4 drop-shadow-lg">
            Paraphraser
          </h1>
          <p className="text-xl text-pink-100 max-w-2xl mx-auto">
            Rewrite your content in different styles and tones to match your needs
          </p>
        </motion.div>

        {/* Style Selection */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <div className="bg-white/20 backdrop-blur-glass rounded-xl p-6 shadow-glass">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Select Paraphrase Style:</h3>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {paraphraseStyles.map((style) => (
                <motion.button
                  key={style.value}
                  onClick={() => setSelectedStyle(style.value)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`p-4 rounded-lg text-center transition-all ${
                    selectedStyle === style.value
                      ? 'bg-white/40 border-2 border-pink-400 shadow-cotton'
                      : 'bg-white/20 border border-white/30 hover:bg-white/30'
                  }`}
                >
                  <div className="font-semibold text-gray-800">{style.label}</div>
                  <div className="text-sm text-gray-600 mt-1">{style.description}</div>
                </motion.button>
              ))}
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <InputWindow
            placeholder="Paste your content here to paraphrase it..."
            onTextChange={setInputText}
            showUpload={true}
            showVoice={true}
          />
          
          <OutputWindow
            content={outputText}
            title="Paraphrased Content"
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
            onClick={handleParaphrase}
            size="lg"
            disabled={!inputText.trim() || isProcessing}
            className="shadow-2xl"
          >
            {isProcessing ? 'Paraphrasing...' : 'Paraphrase!'}
          </ChromeButton>
        </motion.div>
      </div>
    </div>
  );
};

export default Paraphraser;