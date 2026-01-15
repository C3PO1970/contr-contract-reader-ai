import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#020617',
        surface: '#0B1120',
        accent: {
          DEFAULT: '#6366F1',
          hover: '#4F46E5',
        },
        'text-primary': '#F9FAFB',
        'text-muted': '#9CA3AF',
        border: '#1F2937',
      },
    },
  },
  plugins: [],
}

export default config
