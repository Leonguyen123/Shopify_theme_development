module.exports = {
  content: [
    "./**/*.liquid",
    "./snippets/**/*.liquid",
    "./sections/**/*.liquid",
    "./templates/**/*.{liquid,json}",
    "./assets/**/*.{js,ts}",
  ],
  safelist: [
    "w-[10px]",
    "h-[10px]",
    "!w-[10px]",
    "!h-[10px]",
    "w-2.5",
    "h-2.5",
    "flex-none",
    "shrink-0",
    "text-black",
  ],
  theme: { extend: {} },
  plugins: [],
};
