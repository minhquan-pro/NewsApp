import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="footer-inner">
        <p>
          <span className="footer-brand">NewsNow</span> &mdash; Powered by{' '}
          <a href="https://newsapi.org" target="_blank" rel="noopener noreferrer">
            NewsAPI
          </a>
        </p>
        <p className="footer-note">&copy; {year} &middot; For personal and development use only</p>
      </div>
    </footer>
  );
}
