
/** @type {import('tailwindcss').Config} */

export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],

  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#6C63FF',
          dark: '#5148E5',
          light: '#8B84FF',
          soft: '#EFEEFF',
        },

        secondary: {
          DEFAULT: '#A78BFA',
          soft: '#F3EDFF',
        },

        accent: {
          DEFAULT: '#FBBF77',
          soft: '#FFF4E5',
        },

        background: '#F8F8FC',
        surface: '#FFFFFF',

        ink: {
          DEFAULT: '#25243A',
          secondary: '#55546A',
          muted: '#85849A',
        },

        border: '#EAE9F2',

        success: {
          DEFAULT: '#64C9A6',
          soft: '#E8F8F1',
        },

        warning: {
          DEFAULT: '#F4B860',
          soft: '#FFF5E5',
        },

        danger: {
          DEFAULT: '#EF6B73',
          soft: '#FFF0F1',
        },
      },

      fontFamily: {
        sans: [
          'Inter',
          'ui-sans-serif',
          'system-ui',
          'sans-serif',
        ],

        display: [
          'Plus Jakarta Sans',
          'Inter',
          'ui-sans-serif',
          'sans-serif',
        ],
      },

      boxShadow: {
        soft: '0 4px 24px rgba(37, 36, 58, 0.05)',
        card: '0 8px 32px rgba(37, 36, 58, 0.06)',
        elevated: '0 12px 40px rgba(108, 99, 255, 0.12)',
      },

      borderRadius: {
        card: '20px',
        button: '12px',
      },

      transitionDuration: {
        250: '250ms',
      },
    },
  },

  plugins: [],
}
