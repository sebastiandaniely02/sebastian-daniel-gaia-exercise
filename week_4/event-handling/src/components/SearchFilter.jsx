import { useState } from 'react';

// Sample data for our product list
const products = [
  { id: 1, name: 'Apple', category: 'fruit', price: 2.5 },
  { id: 2, name: 'Banana', category: 'fruit', price: 1.8 },
  { id: 3, name: 'Mango', category: 'fruit', price: 4.0 },
  { id: 4, name: 'Carrot', category: 'vegetable', price: 1.2 },
  { id: 5, name: 'Broccoli', category: 'vegetable', price: 3.5 },
  { id: 6, name: 'Spinach', category: 'vegetable', price: 2.2 },
  { id: 7, name: 'Milk', category: 'dairy', price: 6.5 },
  { id: 8, name: 'Cheese', category: 'dairy', price: 12.0 },
];

function SearchFilter() {
  // STATE
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('all');
  const [favorites, setFavorites] = useState([]); // array of product ids
  const [selected, setSelected] = useState(null); // the product picked with Enter / click

  // DERIVED DATA: calculated fresh on every render from state.
  // We do NOT store this in state - it is always computable from searchTerm + category.
  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = category === 'all' || product.category === category;
    return matchesSearch && matchesCategory;
  });

  // Requirements 4 & 5: Escape clears, Enter selects first result
  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      setSearchTerm('');
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filteredProducts.length > 0) {
        setSelected(filteredProducts[0]);
      }
    }
  };

  // Requirement 3: click to add / remove a favourite
  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id)
        ? prev.filter((favId) => favId !== id) // already a favourite -> remove it
        : [...prev, id]                         // not yet -> add it
    );
  };

  return (
    <div style={{ maxWidth: 500, margin: '0 auto', padding: 16 }}>
      <h3>Product Search</h3>

      <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
        {/* Requirement 1: real-time filtering (controlled input) */}
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Search... (Esc to clear, Enter to select)"
          style={{ flex: 1, padding: 8 }}
        />

        {/* Requirement 2: category filter dropdown (also controlled) */}
        <select value={category} onChange={(e) => setCategory(e.target.value)} style={{ padding: 8 }}>
          <option value="all">All</option>
          <option value="fruit">Fruit</option>
          <option value="vegetable">Vegetable</option>
          <option value="dairy">Dairy</option>
        </select>
      </div>

      <ul style={{ listStyle: 'none', padding: 0 }}>
        {filteredProducts.length === 0 && <li>No products found.</li>}

        {filteredProducts.map((product) => {
          const isFavorite = favorites.includes(product.id);
          const isSelected = selected?.id === product.id;

          return (
            <li
              key={product.id}
              onClick={() => setSelected(product)} // clicking the row selects it
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: 10,
                margin: '5px 0',
                border: '1px solid #ccc',
                borderRadius: 4,
                cursor: 'pointer',
                background: isSelected ? 'rgba(0, 123, 255, 0.2)' : 'transparent',
              }}
            >
              <span>
                {product.name} ({product.category}) — RM{product.price.toFixed(2)}
              </span>
              <button
                onClick={(e) => {
                  e.stopPropagation(); // don't let this click bubble up to the <li>
                  toggleFavorite(product.id);
                }}
                style={{ fontSize: 18, background: 'none', border: 'none', cursor: 'pointer' }}
              >
                {isFavorite ? '★' : '☆'}
              </button>
            </li>
          );
        })}
      </ul>

      <p>Favourites: {favorites.length}</p>
      {selected && (
        <p>
          Selected: <strong>{selected.name}</strong>
        </p>
      )}
    </div>
  );
}

export default SearchFilter;