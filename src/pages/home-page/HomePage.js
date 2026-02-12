import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './HomePage.css';

const HomePage = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);

  useEffect(() => {
    fetch('/products.json')
      .then(res => res.json())
      .then(data => {
        const seenCategories = new Set();

        const topSellers = data.products.filter(product => {
          if (!seenCategories.has(product.categoryId)) {
            seenCategories.add(product.categoryId);
            return true;
          }
          return false;
        });

        setFeaturedProducts(topSellers);
      });
  }, []);

  return (
    <main className="home-container">
      <section className="hero-section">
        <h1>Вітаємо у Fresh Garden!</h1>
        <p>Оберіть найкращі фермерські продукти прямо до вашого столу.</p>
      </section>

      <section className="hits-section">
        <h2>Хіти продажів 🔥</h2>

        <div className="product-grid hp-hits-wrapper">
          {featuredProducts.map(product => (
            <div
              key={product.id}
              className={`product-card cat-${product.categoryId}`}
            >
              <div className="image-container">
                <img
                  src={product.image}
                  alt={product.name}
                  className="product-image"
                />
              </div>

              <h4>{product.name}</h4>

              <p>
                Ціна: <strong>{product.price} грн/кг</strong>
              </p>

              <Link to={`/product/${product.id}`}>
                <button className="btn-view">
                  Переглянути
                </button>
              </Link>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
};

export default HomePage;
