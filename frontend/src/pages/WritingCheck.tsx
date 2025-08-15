import React, { useState } from 'react';
import { motion } from 'framer-motion';
import InputWindow from '../components/InputWindow';
import ChromeButton from '../components/ChromeButton';
import { AlertTriangle, CheckCircle, Lightbulb } from 'lucide-react';

interface CheckResult {
  structure: string[];
  grammar: string[];
  suggestions: Array<{
    text: string;
    suggestion: string;
    type: 'error' | 'warning' | 'suggestion';
  }>;
}

const WritingCheck: React.FC = () => {
  const [inputText, setInputText] = useState('');
  const [checkResults, setCheckResults] = useState<CheckResult | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleCheck = async () => {
    if (!inputText.trim()) return;
    
    setIsProcessing(true);
    
    // Simulate processing time
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Mock writing check - in real app, this would call an API
    const mockResults: CheckResult = {
      structure: [
        'Your introduction could be more engaging',
        'Consider adding transition sentences between paragraphs',
        'The conclusion should summarize main points more clearly'
      ],
      grammar: [
        'Found 2 potential comma splice errors',
        'Subject-verb agreement issue in paragraph 2',
        'Consider using active voice instead of passive in some sentences'
      ],
      suggestions: [
        {
          text: 'very good',
          suggestion: 'excellent',
          type: 'suggestion'
        },
        {
          text: 'alot',
          suggestion: 'a lot',
          type: 'error'
        },
        {
          text: 'irregardless',
          suggestion: 'regardless',
          type: 'warning'
        }
      ]
    };
    
    setCheckResults(mockResults);
    setIsProcessing(false);
  };

  const ResultBlock: React.FC<{ 
    title: string; 
    items: string[]; 
    icon: React.ReactNode; 
    color: string;
  }> = ({ title, items, icon, color }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`bg-white/20 backdrop-blur-glass rounded-xl p-6 shadow-glass border-l-4 ${color}`}
    >
      <div className="flex items-center mb-4">
        {icon}
        <h3 className="text-lg font-semibold text-gray-800 ml-2">{title}</h3>
      </div>
      {items.length > 0 ? (
        <ul className="space-y-2">
          {items.map((item, index) => (
            <li key={index} className="text-gray-700 flex items-start">
              <span className="text-gray-400 mr-2">•</span>
              {item}
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-gray-600 italic">No issues found! Great work!</p>
      )}
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-check-gradient p-4 pt-24">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-bold text-white mb-4 drop-shadow-lg">
            Writing Check
          </h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Comprehensive analysis of your writing structure, grammar, and style
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <InputWindow
            placeholder="Paste your content here for writing analysis..."
            onTextChange={setInputText}
            showUpload={true}
            showVoice={true}
          />
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white/20 backdrop-blur-glass rounded-xl p-6 shadow-glass"
          >
            <h3 className="text-lg font-semibold text-gray-800 mb-4">What We Check:</h3>
            <div className="space-y-3">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-blue-500 rounded-full mr-3"></div>
                <span className="text-gray-700">Document structure and flow</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                <span className="text-gray-700">Grammar and syntax errors</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 bg-yellow-500 rounded-full mr-3"></div>
                <span className="text-gray-700">Style and clarity suggestions</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 bg-purple-500 rounded-full mr-3"></div>
                <span className="text-gray-700">Word choice improvements</span>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-center mb-8"
        >
          <ChromeButton
            onClick={handleCheck}
            size="lg"
            disabled={!inputText.trim() || isProcessing}
            className="shadow-2xl"
          >
            {isProcessing ? 'Analyzing...' : 'Check!'}
          </ChromeButton>
        </motion.div>

        {isProcessing && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center justify-center py-12"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              className="w-12 h-12 border-4 border-blue-400 border-t-transparent rounded-full"
            />
          </motion.div>
        )}

        {checkResults && !isProcessing && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-6"
          >
            <ResultBlock
              title="Structure Analysis"
              items={checkResults.structure}
              icon={<AlertTriangle className="text-blue-600" size={20} />}
              color="border-blue-500"
            />
            
            <ResultBlock
              title="Grammar Check"
              items={checkResults.grammar}
              icon={<CheckCircle className="text-green-600" size={20} />}
              color="border-green-500"
            />
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white/20 backdrop-blur-glass rounded-xl p-6 shadow-glass border-l-4 border-yellow-500"
            >
              <div className="flex items-center mb-4">
                <Lightbulb className="text-yellow-600" size={20} />
                <h3 className="text-lg font-semibold text-gray-800 ml-2">Suggestions</h3>
              </div>
              <div className="space-y-3">
                {checkResults.suggestions.map((suggestion, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`p-3 rounded-lg ${
                      suggestion.type === 'error' ? 'bg-red-100' :
                      suggestion.type === 'warning' ? 'bg-yellow-100' :
                      'bg-blue-100'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-gray-700">"{suggestion.text}"</span>
                      <span className="text-gray-500">→</span>
                      <span className="text-gray-800 font-medium">"{suggestion.suggestion}"</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default WritingCheck;