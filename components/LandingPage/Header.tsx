'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useTheme } from '@/providers/theme-provider';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  return (
    <header
      className="sticky top-0 z-50 border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-black transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-6 lg:px-8 py-3 sm:py-4">
        {/* Logo */}
        <div className="flex items-center gap-2 shrink-0">
          <a href="#home" className="flex items-center" aria-label="Mouthfresh Home">
            <Image
              src="/Mouthfresh Original Logo.png"
              alt="Mouthfresh Logo"
              width={150}
              height={50}
              className="h-8 sm:h-10 lg:h-12 w-auto"
              priority
            />
          </a>
        </div>

        {/* Navigation Links - Desktop */}
        <nav className="hidden md:flex items-center gap-4 lg:gap-8">
          <a href="#home" className="text-sm lg:text-base text-black dark:text-white hover:text-green-500 transition-colors whitespace-nowrap">
            Home
          </a>
          <a href="#discover" className="text-sm lg:text-base text-black dark:text-white hover:text-green-500 transition-colors whitespace-nowrap">
            Contact
          </a>
          <a href="#features" className="text-sm lg:text-base text-black dark:text-white hover:text-green-500 transition-colors whitespace-nowrap">
            Gallary
          </a>
          <a href="#about" className="text-sm lg:text-base text-black dark:text-white hover:text-green-500 transition-colors whitespace-nowrap">
            About Us
          </a>
        </nav>

        {/* Right Section - Desktop */}
        <div className="hidden md:flex items-center gap-3 lg:gap-6 shrink-0">
          {/* Theme Toggle Button */}
          <button
            type="button"
            onClick={() => {
              toggleTheme();
            }}
            className="relative inline-flex h-7 w-12 items-center rounded-full bg-gray-200 dark:bg-gray-700 transition-colors duration-300 focus:outline-none cursor-pointer"
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            title={`Current theme: ${theme}`}
          >
            <span
              key={`toggle-${theme}`}
              className={`inline-flex h-5 w-5 transform items-center justify-center rounded-full bg-white shadow-md transition-transform duration-300 ${
                theme === 'dark' ? 'translate-x-5' : 'translate-x-1'
              }`}
            >
              {theme === 'dark' ? (
                <svg
                  key="moon"
                  className="w-3 h-3 text-red-500"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              ) : (
                <svg
                  key="sun"
                  className="w-3 h-3 text-red-500"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="5" />
                  <path d="M12 1v3m0 16v3M4.22 4.22l2.12 2.12m11.32 11.32l2.12 2.12M1 12h3m16 0h3M4.22 19.78l2.12-2.12m11.32-11.32l2.12-2.12" />
                </svg>
              )}
            </span>
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center gap-2 shrink-0">
          {/* Theme Toggle - Mobile */}
          <button
            type="button"
            onClick={() => {
              toggleTheme();
            }}
            className="relative inline-flex h-7 w-12 items-center rounded-full bg-gray-200 dark:bg-gray-700 transition-colors duration-300 focus:outline-none cursor-pointer"
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            title={`Current theme: ${theme}`}
          >
            <span
              key={`toggle-mobile-${theme}`}
              className={`inline-flex h-5 w-5 transform items-center justify-center rounded-full bg-white shadow-md transition-transform duration-300 ${
                theme === 'dark' ? 'translate-x-5' : 'translate-x-1'
              }`}
            >
              {theme === 'dark' ? (
                <svg
                  key="moon-mobile"
                  className="w-3 h-3 text-red-500"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              ) : (
                <svg
                  key="sun-mobile"
                  className="w-3 h-3 text-red-500"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="5" />
                  <path d="M12 1v3m0 16v3M4.22 4.22l2.12 2.12m11.32 11.32l2.12 2.12M1 12h3m16 0h3M4.22 19.78l2.12-2.12m11.32-11.32l2.12-2.12" />
                </svg>
              )}
            </span>
          </button>

          {/* Hamburger Menu */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors text-black dark:text-white"
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {mobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <nav className="md:hidden bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800">
          <div className="px-4 py-3 space-y-3">
            <a href="#home" className="block text-sm text-black dark:text-white hover:text-green-500 transition-colors py-2">
              Home
            </a>
            <a href="#discover" className="block text-sm text-black dark:text-white hover:text-green-500 transition-colors py-2">
              Discover
            </a>
            <a href="#features" className="block text-sm text-black dark:text-white hover:text-green-500 transition-colors py-2">
              Features
            </a>
            <a href="#about" className="block text-sm text-black dark:text-white hover:text-green-500 transition-colors py-2">
              About Us
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
