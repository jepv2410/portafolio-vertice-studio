import { CATEGORIES } from '../data/menu.js';

export function CategoryBar({ activeCategory, countsByCategory, onSelectCategory }) {
  return (
    <nav className="category-nav" aria-label="Categorías del menú">
      <div className="container">
        <div className="category-list">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            const count = countsByCategory[cat.id] ?? 0;
            return (
              <button
                key={cat.id}
                type="button"
                className={`category-pill ${isActive ? 'category-pill--active' : ''}`}
                aria-current={isActive ? 'true' : undefined}
                onClick={() => onSelectCategory(cat.id)}
              >
                <span>{cat.label}</span>
                <span className="category-count tabular">({count})</span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
