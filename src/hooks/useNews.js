import { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { getTopHeadlines, searchArticles, PAGE_SIZE } from '../api/newsapi';

export function useNews() {
  const { view, activeCategory, searchQuery, page } = useApp();
  const [articles, setArticles] = useState([]);
  const [totalResults, setTotalResults] = useState(0);
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState(null);

  useEffect(() => {
    if (view === 'search' && !searchQuery.trim()) {
      setArticles([]);
      setStatus('idle');
      return;
    }

    let cancelled = false;
    setStatus('loading');
    setError(null);

    const promise = view === 'search'
      ? searchArticles({ query: searchQuery, page })
      : getTopHeadlines({ category: activeCategory || undefined, page });

    promise
      .then(data => {
        if (cancelled) return;
        const clean = (data.articles || []).filter(a => a.title !== '[Removed]');
        setArticles(clean);
        setTotalResults(Math.min(data.totalResults || 0, 100));
        setStatus('success');
      })
      .catch(err => {
        if (cancelled) return;
        setError(err.message);
        setStatus('error');
      });

    return () => { cancelled = true; };
  }, [view, activeCategory, searchQuery, page]);

  const totalPages = Math.ceil(totalResults / PAGE_SIZE);

  return { articles, totalPages, totalResults, status, error };
}
