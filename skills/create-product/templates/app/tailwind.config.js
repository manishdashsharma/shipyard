const palette = require('./src/theme/palette.json');

module.exports = {
  content: ['./src/**/*.{js,jsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: palette,
      fontFamily: {
        sans: ['Inter-Regular'],
        'sans-medium': ['Inter-Medium'],
        'sans-semibold': ['Inter-SemiBold'],
        'sans-bold': ['Inter-Bold'],
      },
      fontSize: {
        display: ['30px', { lineHeight: '36px', letterSpacing: '-0.8px' }],
        title: ['17px', { lineHeight: '23px', letterSpacing: '-0.2px' }],
        headline: ['15px', { lineHeight: '21px' }],
        body: ['14px', { lineHeight: '20px' }],
        footnote: ['12px', { lineHeight: '16px' }],
      },
      borderRadius: {
        thumb: '14px',
        card: '22px',
        sheet: '28px',
      },
    },
  },
  plugins: [],
};
