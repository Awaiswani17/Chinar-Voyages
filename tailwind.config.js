/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#FAFAF8',
        surface: '#FFFFFF',
        sand: '#F4F2EC',
        ink: '#111110',
        body: '#4F4E49',
        muted: '#7A7870',
        hairline: '#E6E4DD',
        saffron: '#C68A3E',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        pill: '0 20px 50px -12px rgba(17, 17, 16, 0.14)',
        card: '0 10px 30px -14px rgba(17, 17, 16, 0.10)',
        lift: '0 24px 48px -18px rgba(17, 17, 16, 0.16)',
      },
      borderRadius: {
        banner: '1.75rem',
      },
    },
  },
  plugins: [],
};
