const API_KEY = import.meta.env.VITE_NEWS_API_KEY;
const BASE_URL = 'https://newsapi.org/v2';

async function request(endpoint, params = {}) {
  const url = new URL(`${BASE_URL}${endpoint}`);
  url.searchParams.set('apiKey', API_KEY);
  Object.entries(params).forEach(([k, v]) => {
    if (v !== undefined && v !== null && v !== '') {
      url.searchParams.set(k, String(v));
    }
  });

  const res = await fetch(url.toString());
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || `HTTP error ${res.status}`);
  }
  return res.json();
}

export const PAGE_SIZE = 12;

export const getTopHeadlines = ({ country = 'us', category, page = 1 }) =>
  request('/top-headlines', { country, category, pageSize: PAGE_SIZE, page });

export const searchArticles = ({ query, sortBy = 'publishedAt', page = 1, language = 'en' }) =>
  request('/everything', { q: query, sortBy, language, pageSize: PAGE_SIZE, page });
