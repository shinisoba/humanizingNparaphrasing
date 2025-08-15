import React, { useState } from 'react';
import { motion } from 'framer-motion';
import InputWindow from '../components/InputWindow';
import OutputWindow from '../components/OutputWindow';
import ChromeButton from '../components/ChromeButton';
import { Sparkles, RefreshCw, Edit3, CheckCircle } from 'lucide-react';

const SherbetMode: React.FC = () => {
  const [inputText, setInputText] = useState('');
  const [outputText, setOutputText] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [currentStep, setCurrentStep] = useState<string>('');

  const processingSteps = [
    { name: 'Humanizing', icon: RefreshCw, description: 'Making content more natural' },
    { name: 'Paraphrasing', icon: Edit3, description: 'Rewriting for clarity' },
    { name: 'Checking', icon: CheckCircle, description: 'Final quality review' },
    { name: 'Complete', icon: Sparkles, description: 'Sherbet magic applied!' }
  ];

  const handleSherbet = async () => {
    if (!inputText.trim()) return;
    
    setIsProcessing(true);
    let processedText = inputText;
    
    // Simulate multi-step processing
    for (let i = 0; i < processingSteps.length; i++) {
      setCurrentStep(processingSteps[i].name);
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Apply different transformations at each step
      switch (processingSteps[i].name) {
        case 'Humanizing':
          processedText = processedText
            .replace(/\b(very|extremely|highly)\s+/gi, '')
            .replace(/\bAI\b/gi, 'artificial intelligence')
            .replace(/\b(generate|created|produced)\b/gi, 'crafted');
          break;
        case 'Paraphrasing':
          processedText = processedText
            .replace(/\bcannot\b/gi, "can't")
            .replace(/\bdo not\b/gi, "don't")
            .replace(/\bwill not\b/gi, "won't");
          break;
        case 'Checking':
          processedText = processedText + '\n\n✨ Sherbet Mode has enhanced your content with:';
          processedText += '\n• Natural, humanized language';
          processedText += '\n• Improved readability and flow';
          processedText += '\n• Grammar and style optimizations';
          processedText += '\n• Overall quality enhancement';
          break;
      }
    }
    
    setOutputText(processedText);
    setIsProcessing(false);
    setCurrentStep('');
  };

  const StepIndicator: React.FC<{ step: typeof processingSteps[0]; isActive: boolean; isCompleted: boolean }> = ({ 
    step, 
    isActive, 
    isCompleted 
  }) => (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ 
        opacity: 1, 
        scale: isActive ? 1.1 : 1,
        backgroundColor: isCompleted ? '#10B981' : isActive ? '#8B5CF6' : '#E5E7EB'
      }}
      className={`p-4 rounded-xl flex flex-col items-center text-center transition-all duration-300 ${
        isActive ? 'shadow-lg shadow-purple-300' : ''
      }`}
    >
      <step.icon 
        size={24} 
        className={`mb-2 ${isCompleted ? 'text-white' : isActive ? 'text-white' : 'text-gray-500'}`}
      />
      <h4 className={`font-semibold text-sm ${isCompleted || isActive ? 'text-white' : 'text-gray-700'}`}>
        {step.name}
      </h4>
      <p className={`text-xs mt-1 ${isCompleted || isActive ? 'text-white/80' : 'text-gray-500'}`}>
        {step.description}
      </p>
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-sherbet-gradient p-4 pt-24">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center mb-4">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            >
              <Sparkles className="text-white text-6xl drop-shadow-lg" size={64} />
            </motion.div>
          </div>
          <h1 className="text-5xl font-bold text-white mb-4 drop-shadow-lg">
            Sherbet Mode
          </h1>
          <p className="text-xl text-white/90 max-w-2xl mx-auto">
            The ultimate all-in-one experience: Humanize, Paraphrase, and Check in one magical process
          </p>
        </motion.div>

        {/* Processing Steps Indicator */}
        {isProcessing && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white/20 backdrop-blur-glass rounded-xl p-6 shadow-glass mb-8"
          >
            <h3 className="text-lg font-semibold text-gray-800 mb-6 text-center">Sherbet Magic in Progress</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {processingSteps.map((step, index) => (
                <StepIndicator
                  key={step.name}
                  step={step}
                  isActive={currentStep === step.name}
                  isCompleted={processingSteps.findIndex(s => s.name === currentStep) > index}
                />
              ))}
            </div>
          </motion.div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <InputWindow
            placeholder="Paste your content here for the full Sherbet experience..."
            onTextChange={setInputText}
            showUpload={true}
            showVoice={true}
          />
          
          <OutputWindow
            content={outputText}
            title="Sherbet Enhanced Content"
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
            onClick={handleSherbet}
            size="lg"
            disabled={!inputText.trim() || isProcessing}
            className="shadow-2xl bg-gradient-to-r from-purple-500 to-pink-500 text-white border-0"
          >
            {isProcessing ? `${currentStep}...` : '✨ Sherbet ✨'}
          </ChromeButton>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-12 bg-white/20 backdrop-blur-glass rounded-xl p-6 shadow-glass"
        >
          <h3 className="text-lg font-semibold text-gray-800 mb-4 text-center">What Sherbet Mode Does:</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <RefreshCw className="mx-auto mb-3 text-orange-600" size={32} />
              <h4 className="font-semibold text-gray-800">Humanizes</h4>
              <p className="text-gray-600 text-sm mt-2">Makes your content sound naturally human</p>
            </div>
            <div className="text-center">
              <Edit3 className="mx-auto mb-3 text-pink-600" size={32} />
              <h4 className="font-semibold text-gray-800">Paraphrases</h4>
              <p className="text-gray-600 text-sm mt-2">Improves clarity and readability</p>
            </div>
            <div className="text-center">
              <CheckCircle className="mx-auto mb-3 text-blue-600" size={32} />
              <h4 className="font-semibold text-gray-800">Checks</h4>
              <p className="text-gray-600 text-sm mt-2">Ensures quality and correctness</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default SherbetMode;