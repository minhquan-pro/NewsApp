import ArticleCard from '../ArticleCard/ArticleCard';
import Skeleton from '../Skeleton/Skeleton';
import './ArticleGrid.css';

export default function ArticleGrid({ articles, status }) {
  if (status === 'loading') {
    return (
      <div className="article-grid">
        {Array.from({ length: 12 }, (_, i) => <Skeleton key={i} />)}
      </div>
    );
  }

  if (status === 'idle') {
    return (
      <div className="empty-state">
        <p>Enter a search term to find articles.</p>
      </div>
    );
  }

  if (status === 'success' && articles.length === 0) {
    return (
      <div className="empty-state">
        <p>No articles found. Try a different search or category.</p>
      </div>
    );
  }

  if (status === 'error') return null;

  return (
    <div className="article-grid">
      {articles.map((article, i) => (
        <ArticleCard key={article.url || i} article={article} />
      ))}
    </div>
  );
}
