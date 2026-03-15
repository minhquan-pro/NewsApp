import { formatDate, truncate, cleanTitle } from '../../utils/helpers';
import './ArticleCard.css';

const ArrowIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </svg>
);

export default function ArticleCard({ article }) {
  const { title, description, url, urlToImage, publishedAt, source } = article;
  const cleanedTitle = cleanTitle(title);

  return (
    <article className="article-card">
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="card-image-link"
        tabIndex={-1}
        aria-hidden="true"
      >
        <div className="card-image-wrapper">
          {urlToImage ? (
            <img
              src={urlToImage}
              alt=""
              loading="lazy"
              onError={e => {
                e.currentTarget.parentElement.classList.add('card-image-wrapper--fallback');
                e.currentTarget.remove();
              }}
            />
          ) : (
            <div className="card-image-wrapper--fallback" />
          )}
        </div>
      </a>

      <div className="card-body">
        <div className="card-meta">
          {source?.name && (
            <span className="card-source">{source.name}</span>
          )}
          <span className="card-date">{formatDate(publishedAt)}</span>
        </div>

        <a href={url} target="_blank" rel="noopener noreferrer">
          <h3 className="card-title">{cleanedTitle}</h3>
        </a>

        {description && (
          <p className="card-description">{truncate(description)}</p>
        )}

        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="card-read-more"
        >
          Read full article <ArrowIcon />
        </a>
      </div>
    </article>
  );
}
