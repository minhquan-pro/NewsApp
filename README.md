# NewsNow

A professional news application built with React + Vite that displays the latest headlines from around the world, powered by the [NewsAPI](https://newsapi.org).

## Features

- **Top Headlines** — Latest breaking news from around the world
- **7 Categories** — Business, Entertainment, Health, Science, Sports, Technology
- **Full-text Search** — Search across millions of articles
- **Pagination** — Navigate through results with smart page controls
- **Dark / Light Mode** — Toggle with one click, preference saved in localStorage
- **Skeleton Loading** — Smooth loading states with shimmer animation
- **Responsive Design** — Works on all screen sizes
- **Error Handling** — Clear error messages with API key guidance

## Tech Stack

| Tool | Purpose |
|------|---------|
| React 19 | UI framework |
| Vite | Build tool & dev server |
| NewsAPI | News data source |
| CSS Variables | Theming (dark/light mode) |
| Native `fetch` | HTTP requests (no axios) |

## Prerequisites

- [Node.js](https://nodejs.org) v18 or higher
- A free NewsAPI key from [newsapi.org/register](https://newsapi.org/register)

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/your-username/news-app.git
cd news-app
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

```bash
cp .env.example .env
```

Open `.env` and add your API key:

```env
VITE_NEWS_API_KEY=your_actual_api_key_here
```

### 4. Start the development server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `VITE_NEWS_API_KEY` | Yes | Your API key from [newsapi.org](https://newsapi.org) |

> All Vite environment variables must be prefixed with `VITE_` to be accessible in the browser.

## Project Structure

```
news-app/
├── src/
│   ├── api/
│   │   └── newsapi.js        # NewsAPI fetch functions
│   ├── components/
│   │   ├── ArticleCard/      # Individual news card
│   │   ├── ArticleGrid/      # Responsive grid of cards
│   │   ├── CategoryBar/      # Category navigation
│   │   ├── ErrorBanner/      # Error display
│   │   ├── Footer/           # Page footer
│   │   ├── Navbar/           # Top navigation with search
│   │   ├── Pagination/       # Page controls
│   │   ├── SearchBar/        # Search input form
│   │   └── Skeleton/         # Loading placeholder
│   ├── context/
│   │   └── AppContext.jsx    # Global state (theme, navigation, search)
│   ├── hooks/
│   │   ├── useDebounce.js    # Debounce utility hook
│   │   └── useNews.js        # Data fetching hook
│   ├── utils/
│   │   └── helpers.js        # Date formatting, text truncation
│   ├── App.jsx
│   ├── index.css             # Global styles & CSS variables
│   └── main.jsx
├── .env.example
├── index.html
└── package.json
```

## API Notes

This project uses the **free (Developer)** tier of NewsAPI:

| Limitation | Value |
|------------|-------|
| Requests per day | 100 |
| Search results max | 100 articles |
| Article age (search) | Last 1 month |
| Allowed origins | `localhost` only |

> **Important:** The free plan only works on `localhost`. To deploy to production, you need a paid NewsAPI plan.

## Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build locally |

## Deployment

### Vercel / Netlify

1. Push your code to GitHub
2. Import the project in Vercel or Netlify
3. Add `VITE_NEWS_API_KEY` as an environment variable in the dashboard
4. Deploy

> Note: A paid NewsAPI plan is required for production deployments (free plan blocks non-localhost origins).

## License

MIT
