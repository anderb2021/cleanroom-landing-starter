import type { Config } from 'tailwindcss'
export default {
  content: ["./app/**/*.{ts,tsx,mdx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: {
    colors: { brand: { 500: "#10b981", 400:"#34d399" } }
  }},
  plugins: [],
} satisfies Config