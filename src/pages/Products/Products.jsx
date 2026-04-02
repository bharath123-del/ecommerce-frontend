import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../../components/ProductCard/ProductCard';
import { productsAPI, categoriesAPI } from '../../services/api';
import { FiFilter, FiX } from 'react-icons/fi';
import './Products.css';

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);

  const search = searchParams.get('search') || '';
  const category = searchParams.get('category') || '';
  const sort = searchParams.get('sort') || 'newest';
  const page = parseInt(searchParams.get('page') || '1');

  useEffect(() => {
    categoriesAPI.getAll().then(res => setCategories(res.data)).catch(() => {});
  }, []);

  useEffect(() => {
    setLoading(true);
    const params = { page, limit: 12, sort };
    if (search) params.search = search;
    if (category) params.category = category;

    productsAPI.getAll(params)
      .then(res => {
        setProducts(res.data.products);
        setTotal(res.data.total);
      })
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, [search, category, sort, page]);

  const updateParam = (key, value) => {
    const params = new URLSearchParams(searchParams);
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    params.set('page', '1');
    setSearchParams(params);
  };

  return (
    <main className="products-page" id="products-page">
      <div className="container">
        {/* Page Header */}
        <div className="products-page__header">
          <div>
            <h1 className="products-page__title">
              {search ? `Search: "${search}"` : category ? categories.find(c => c.slug === category)?.name || 'Products' : 'All Products'}
            </h1>
            <p className="products-page__count">{total} products found</p>
          </div>
          <div className="products-page__controls">
            <select
              className="input-field products-page__sort"
              value={sort}
              onChange={(e) => updateParam('sort', e.target.value)}
              id="sort-select"
            >
              <option value="newest">Newest First</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="name">Name A-Z</option>
            </select>
            <button
              className="btn btn-outline btn-sm products-page__filter-toggle"
              onClick={() => setShowFilters(!showFilters)}
            >
              <FiFilter /> Filters
            </button>
          </div>
        </div>

        <div className="products-page__layout">
          {/* Sidebar Filters */}
          <aside className={`products-page__sidebar ${showFilters ? 'products-page__sidebar--open' : ''}`}>
            <div className="products-page__sidebar-header">
              <h3>Filters</h3>
              <button className="products-page__sidebar-close" onClick={() => setShowFilters(false)}>
                <FiX />
              </button>
            </div>

            {/* Category Filter */}
            <div className="products-page__filter-group">
              <h4 className="products-page__filter-title">Category</h4>
              <button
                className={`products-page__filter-btn ${!category ? 'products-page__filter-btn--active' : ''}`}
                onClick={() => updateParam('category', '')}
              >
                All Categories
              </button>
              {categories.map(cat => (
                <button
                  key={cat.id}
                  className={`products-page__filter-btn ${category === cat.slug ? 'products-page__filter-btn--active' : ''}`}
                  onClick={() => updateParam('category', cat.slug)}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </aside>

          {/* Product Grid */}
          <div className="products-page__main">
            {/* Active Filters */}
            {(search || category) && (
              <div className="products-page__active-filters">
                {search && (
                  <span className="products-page__filter-tag">
                    Search: {search}
                    <button onClick={() => updateParam('search', '')}><FiX /></button>
                  </span>
                )}
                {category && (
                  <span className="products-page__filter-tag">
                    {categories.find(c => c.slug === category)?.name}
                    <button onClick={() => updateParam('category', '')}><FiX /></button>
                  </span>
                )}
              </div>
            )}

            {loading ? (
              <div className="products-page__grid">
                {[1,2,3,4,5,6].map(i => (
                  <div key={i} className="skeleton" style={{ height: 320, borderRadius: 16 }}></div>
                ))}
              </div>
            ) : products.length > 0 ? (
              <div className="products-page__grid">
                {products.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="products-page__empty">
                <span className="products-page__empty-emoji">🐾</span>
                <h3>No products found</h3>
                <p>Try adjusting your search or filters</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
