export const ENV = {
  PIXABAY_API_KEY: import.meta.env.VITE_PIXABAY_API_KEY,
  PIXABAY_BASE_URL: import.meta.env.VITE_PIXABAY__BASE_URL,
  VITE_PER_PAGE_INITIAL: parseInt(import.meta.env.VITE_PER_PAGE_INITIAL),
  PER_PAGE_LOAD_MORE: parseInt(import.meta.env.VITE_PER_PAGE_LOAD_MORE),
  SCROLL_THERESHOLD: parseInt(import.meta.env.VITE_SCROLL_THERESHOLD),
  LOAD_MORE_DELAY: parseInt(import.meta.env.VITE_LOAD_MORE_DELAY),
};

export const CATEGORIES = [
  "Tranding",
  "Technology",
  "Nature",
  "People",
  "Animals",
  "Architecture",
  "Travel",
  "Food",
  "Indian",
  "Russian",
];

export const STORGE_KEY = "pixabay_favrouit";
