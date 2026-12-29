import '@testing-library/jest-dom/vitest';

// Suppress browser APIs not available in jsdom that the app calls defensively.
window.scrollTo = window.scrollTo || (() => {});
window.matchMedia =
  window.matchMedia ||
  (() => ({ matches: false, addEventListener: () => {}, removeEventListener: () => {} }));