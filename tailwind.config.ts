import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#2d5016',
        secondary: '#8b4513',
        accent: '#d4a574',
        light: '#f5f1ed',
      },
    },
  },
  plugins: [],
}
export default config
