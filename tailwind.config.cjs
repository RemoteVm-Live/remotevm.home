module.exports = {
  content: ['./index.html', './assets/**/*.js'],

  corePlugins: {
    preflight: false
  },

  theme: {
    extend: {
      fontFamily: {
        vazir: ['Vazirmatn', 'sans-serif']
      },
      colors: {
        'neon-blue': '#00bfff',
        neon: '#0fffff',
        'neon-pink': '#ff32d3',
        primary: '#6366f1',
        success: '#22c55e'
      },
      animation: {
        'pulse-glow': 'pulse-glow 2s infinite',
        float: 'float 3s ease-in-out infinite'
      }
    }
  },

  plugins: []
};