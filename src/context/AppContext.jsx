import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const AppContext = createContext();

export const CATEGORIES = [
  { id: '', label: 'Top Headlines' },
  { id: 'business', label: 'Business' },
  { id: 'entertainment', label: 'Entertainment' },
  { id: 'health', label: 'Health' },
  { id: 'science', label: 'Science' },
  { id: 'sports', label: 'Sports' },
  { id: 'technology', label: 'Technology' },
];

export function AppProvider({ children }) {
  const [theme, setTheme] = useState(() => localStorage.getItem('news-theme') || 'light');
  const [view, setView] = useState('headlines');
  const [activeCategory, setActiveCategory] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(1);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('news-theme', theme);
  }, [theme]);

  const toggleTheme = useCallback(() => setTheme(t => t === 'light' ? 'dark' : 'light'), []);

  const selectCategory = useCallback((categoryId) => {
    setActiveCategory(categoryId);
    setView('headlines');
    setPage(1);
  }, []);

  const submitSearch = useCallback((query) => {
    setSearchQuery(query);
    setView('search');
    setPage(1);
  }, []);

  const goToPage = useCallback((n) => {
    setPage(n);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <AppContext.Provider value={{
      theme, toggleTheme,
      view, activeCategory, searchQuery, page,
      selectCategory, submitSearch, goToPage,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
