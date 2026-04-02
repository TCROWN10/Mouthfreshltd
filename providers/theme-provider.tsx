'use client';

import { createContext, useContext, useEffect, useState, ReactNode } from 'react';

type Theme = 'light' | 'dark';

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

// Helper function to apply theme to DOM
function applyTheme(theme: Theme) {
  if (typeof document === 'undefined') return;

  const html = document.documentElement;
  const body = document.body;

  if (theme === 'dark') {
    html.classList.add('dark');
    body.classList.add('dark');
    // Force visible dark background/text as a fallback
    html.style.backgroundColor = '#000000';
    body.style.backgroundColor = '#000000';
    body.style.color = '#ffffff';
  } else {
    html.classList.remove('dark');
    body.classList.remove('dark');
    // Force visible light background/text as a fallback
    html.style.backgroundColor = '#ffffff';
    body.style.backgroundColor = '#ffffff';
    body.style.color = '#000000';
  }

  // Sync with DaisyUI + other theme-aware libs
  html.setAttribute('data-theme', theme === 'dark' ? 'dark' : 'light');

  // Persist choice
  if (typeof localStorage !== 'undefined') {
    localStorage.setItem('theme', theme);
  }
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  // Always start with 'light' to match server render - prevents hydration mismatch
  const [theme, setTheme] = useState<Theme>('light');
  const [mounted, setMounted] = useState(false);

  // Initialize theme on client side only (after mount)
  useEffect(() => {
    setMounted(true);
    
    // Check what script already set (if any)
    const htmlHasDark = document.documentElement.classList.contains('dark');
    const saved = window.localStorage.getItem('theme') as Theme | null;
    
    let initialTheme: Theme;
    
    // Prioritize saved preference
    if (saved === 'light' || saved === 'dark') {
      initialTheme = saved;
    } else if (htmlHasDark) {
      // Then check what script set
      initialTheme = 'dark';
    } else {
      // Finally, check system preference
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      initialTheme = prefersDark ? 'dark' : 'light';
    }
    
    setTheme(initialTheme);
    applyTheme(initialTheme);
  }, []);

  // Apply theme whenever it changes (only after mount)
  useEffect(() => {
    if (mounted) {
      applyTheme(theme);
    }
  }, [theme, mounted]);

  const toggleTheme = () => {
    setTheme((prev) => {
      const newTheme = prev === 'light' ? 'dark' : 'light';
      return newTheme;
    });
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
}
