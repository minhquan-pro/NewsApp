import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import './SearchBar.css';

const SearchIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

const ClearIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

export default function SearchBar() {
  const [input, setInput] = useState('');
  const { submitSearch } = useApp();

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = input.trim();
    if (trimmed) submitSearch(trimmed);
  }

  function handleClear() {
    setInput('');
  }

  return (
    <form className="search-bar" onSubmit={handleSubmit} role="search">
      <span className="search-icon" aria-hidden="true">
        <SearchIcon />
      </span>
      <input
        className="search-input"
        type="search"
        placeholder="Search news..."
        value={input}
        onChange={e => setInput(e.target.value)}
        aria-label="Search articles"
        autoComplete="off"
      />
      {input && (
        <button
          type="button"
          className="search-clear"
          onClick={handleClear}
          aria-label="Clear search"
          tabIndex={0}
        >
          <ClearIcon />
        </button>
      )}
      <button type="submit" className="search-submit" aria-label="Submit search">
        Search
      </button>
    </form>
  );
}
