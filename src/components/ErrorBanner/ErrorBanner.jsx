import './ErrorBanner.css';

export default function ErrorBanner({ message }) {
  const isApiKeyError = message?.toLowerCase().includes('apikey') ||
    message?.toLowerCase().includes('api key') ||
    message?.toLowerCase().includes('401');

  return (
    <div className="error-banner" role="alert">
      <div className="error-icon" aria-hidden="true">⚠</div>
      <div className="error-content">
        <strong>Failed to load articles</strong>
        <p>{message}</p>
        {isApiKeyError && (
          <p className="error-hint">
            Check that your <code>VITE_NEWS_API_KEY</code> in <code>.env</code> is set correctly.
          </p>
        )}
      </div>
    </div>
  );
}
