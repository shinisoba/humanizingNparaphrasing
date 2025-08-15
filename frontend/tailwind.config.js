/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cotton: {
          pink: '#FFB6C1',
          peach: '#FFCCCB',
          lavender: '#E6E6FA',
          sky: '#87CEEB',
          cream: '#FFF8DC',
          orange: '#FFB347',
          yellow: '#FFFF99'
        },
        chrome: {
          light: '#E5E5E5',
          medium: '#C0C0C0',
          dark: '#A8A8A8'
        }
      },
      backgroundImage: {
        'cotton-candy': 'linear-gradient(135deg, #87CEEB 0%, #FFB6C1 25%, #FFCCCB 50%, #FFB347 75%, #FFFF99 100%)',
        'humanizer-gradient': 'linear-gradient(135deg, #FFB347 0%, #FFFF99 100%)',
        'paraphraser-gradient': 'linear-gradient(135deg, #FFB6C1 0%, #FFCCCB 100%)',
        'check-gradient': 'linear-gradient(135deg, #87CEEB 0%, #E6E6FA 100%)',
        'sherbet-gradient': 'linear-gradient(135deg, #87CEEB 0%, #FFB6C1 25%, #FFCCCB 50%, #FFB347 75%, #FFFF99 100%)',
        'chrome-button': 'linear-gradient(145deg, #E5E5E5 0%, #C0C0C0 50%, #A8A8A8 100%)'
      },
      boxShadow: {
        'chrome': '0 4px 15px rgba(0, 0, 0, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.8), inset 0 -1px 0 rgba(0, 0, 0, 0.2)',
        'glass': '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
        'cotton': '0 8px 32px 0 rgba(255, 182, 193, 0.3)'
      },
      backdropBlur: {
        'glass': '10px'
      }
    },
  },
  plugins: [require('daisyui')],
  daisyui: {
    themes: ["light"],
  },
};