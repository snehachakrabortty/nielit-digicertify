module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        pastelPink: '#ffe4ec',
        pastelBlue: '#e0f0ff',
        pastelWhite: '#ffffff',
        accent: '#052467ff',
        softShadow: 'rgba(163,191,250,0.2)'
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
