/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#0D0D12",
          darkest: "#050508",
          light: "#1A1A24",
        },
        accent: {
          DEFAULT: "#EC4899", // Vibrant Pink
          hover: "#F472B6",
          dark: "#BE185D",
        },
        dark: {
          text: "#2A2A35",
        },
        light: {
          DEFAULT: "#FAF8F5", // Ivory
          section: "#F3F0EB",
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['"Playfair Display"', 'serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      animation: {
        'marquee': 'marquee 25s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-100%)' },
        }
      }
    },
  },
  plugins: [],
}
