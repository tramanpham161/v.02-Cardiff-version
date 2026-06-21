import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Sector palette — drives map pins, filter legend and detail-panel accents.
        // VCSE = emerald-600, Education = blue-600, Public = amber-600, Private = rose-600
        // Keep these named so the same hex flows from CSS into the MapLibre paint specs.
        sector: {
          vcse: "#059669",       // emerald-600
          education: "#2563eb",  // blue-600
          public: "#d97706",     // amber-600
          private: "#e11d48",    // rose-600
        },
        insight: "#f59e0b",      // amber-500 (community insight pins)
      },
    },
  },
  plugins: [],
};

export default config;
