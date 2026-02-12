import React, { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import Breadcrumbs from '../../components/Breadcrumbs';
import './ProductsPage.css';

const ProductsPage = () => {
  const [data, setData] = useState({ categories: [], products: [] });
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  
  const categoryId = queryParams.get('category') ? Number(queryParams.get('category')) : null;
  const subcategoryId = queryParams.get('subcategory') ? Number(queryParams.get('subcategory')) : null;

  useEffect(() => {
    fetch('/products.json')
      .then(response => response.json())
      .then(json => setData(json))
      .catch(err => console.error("Помилка завантаження бази:", err));
  }, []);

  if (!categoryId) {
    const mainCategories = data.categories.filter(cat => cat.parentId === null);
    return (
      <main className="catalog-container">
        <Breadcrumbs categoryId={null} categories={data.categories} />
        <h1>Каталог продуктів</h1>
        <div className="category-grid">
          {mainCategories.map(cat => (
            <Link key={cat.id} to={`/products?category=${cat.id}`} className="no-decor">
              <div className={`category-card cat-${cat.id}`}>
                <img src={cat.image} alt={cat.name} className="cat-img" />
                <h3>{cat.name}</h3>
              </div>
            </Link>
          ))}
        </div>
      </main>
    );
  }

  if (categoryId && !subcategoryId) {
    const currentCategory = data.categories.find(c => c.id === categoryId);
    const subcategories = data.categories.filter(c => c.parentId === categoryId);
    const subIds = subcategories.map(s => s.id);

    const seenSubs = new Set();
    const categoryHits = data.products
      .filter(p => subIds.includes(p.categoryId))
      .filter(p => {
        if (!seenSubs.has(p.categoryId)) {
          seenSubs.add(p.categoryId);
          return true;
        }
        return false;
      });

    return (
      <main className={`catalog-container cat-${categoryId}`}>
        <Breadcrumbs categoryId={categoryId} categories={data.categories} />
        <h1>{currentCategory?.name}</h1>

        <section className="subcategory-section">
          <div className="category-grid">
            {subcategories.map(sub => (
              <Link key={sub.id} to={`/products?category=${categoryId}&subcategory=${sub.id}`} className="no-decor">
                <div className={`category-card cat-${categoryId}`}>
                  <img src={sub.image} alt={sub.name} className="sub-img" />
                  <h4>{sub.name}</h4>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="hits-section">
          <h2>Хіти продажів в розділі {currentCategory?.name} 🔥</h2>
          <div className="hits-grid">
            {categoryHits.map(p => (
              <div key={p.id} className={`product-card cat-${categoryId}`}>
                <img src={p.image} alt={p.name} className="hit-img" />
                <h4>{p.name}</h4>
                <p><strong>{p.price} грн/кг</strong></p>
                <Link to={`/product/${p.id}`}>
                  <button className="btn-small">Дивитись</button>
                </Link>
              </div>
            ))}
          </div>
        </section>
      </main>
    );
  }

  const currentSubcategory = data.categories.find(c => c.id === subcategoryId);
  const filteredProducts = data.products.filter(p => p.categoryId === subcategoryId);

  return (
    <main className={`catalog-container cat-${categoryId}`}>
      <Breadcrumbs categoryId={subcategoryId} categories={data.categories} />
      <h1>{currentSubcategory?.name}</h1>
      <div className="product-list-grid">
        {filteredProducts.map(p => (
          <div key={p.id} className={`product-card cat-${p.categoryId}`}>
            <img src={p.image} alt={p.name} className="product-img" />
            <h3>{p.name}</h3>
            <p><strong>{p.price} грн/кг</strong></p>
            <Link to={`/product/${p.id}`}><button className="btn-view">Детальніше</button></Link>
          </div>
        ))}
      </div>
    </main>
  );
};

export default ProductsPage;
