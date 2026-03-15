import { useApp, CATEGORIES } from '../../context/AppContext';
import './CategoryBar.css';

export default function CategoryBar() {
  const { activeCategory, selectCategory, view } = useApp();

  return (
    <div className="category-bar" role="navigation" aria-label="News categories">
      <div className="category-inner">
        {CATEGORIES.map(cat => {
          const isActive = view === 'headlines' && activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              className={`category-btn${isActive ? ' category-btn--active' : ''}`}
              onClick={() => selectCategory(cat.id)}
              aria-pressed={isActive}
            >
              {cat.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
