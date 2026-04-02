'use client';

export default function ScrollToTop() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      className="shrink-0 w-12 h-12 rounded-full border-2 border-red-500 bg-white dark:bg-gray-900 flex items-center justify-center text-fresh-green hover:bg-red-50 dark:hover:bg-gray-800 transition-colors"
      aria-label="Scroll to top"
    >
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
        <path d="M7.41 15.41L12 10.83l4.59 4.58L18 14l-6-6-6 6z" />
      </svg>
    </button>
  );
}
