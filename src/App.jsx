import { useApp } from './context/AppContext';
import { useNews } from './hooks/useNews';
import Navbar from './components/Navbar/Navbar';
import CategoryBar from './components/CategoryBar/CategoryBar';
import ArticleGrid from './components/ArticleGrid/ArticleGrid';
import Pagination from './components/Pagination/Pagination';
import ErrorBanner from './components/ErrorBanner/ErrorBanner';
import Footer from './components/Footer/Footer';
import './App.css';

export default function App() {
  const { view, activeCategory, searchQuery } = useApp();
  const { articles, totalPages, totalResults, status, error } = useNews();

  const heading = (() => {
    if (view === 'search') {
      return status === 'success'
        ? `Search: "${searchQuery}" — ${totalResults} results`
        : `Search: "${searchQuery}"`;
    }
    if (activeCategory) {
      return activeCategory.charAt(0).toUpperCase() + activeCategory.slice(1);
    }
    return 'Top Headlines';
  })();

  return (
    <div className="app-layout">
      <Navbar />
      <CategoryBar />

      <main className="main-content">
        <div className="content-inner">
          <h2 className="section-heading">{heading}</h2>
          {error && <ErrorBanner message={error} />}
          <ArticleGrid articles={articles} status={status} />
          {status === 'success' && totalPages > 1 && (
            <Pagination totalPages={totalPages} />
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
