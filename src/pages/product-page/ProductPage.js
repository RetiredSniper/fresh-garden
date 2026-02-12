import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Breadcrumbs from '../../components/Breadcrumbs';
import { CartContext } from '../../components/CartContext';
import './ProductPage.css';

const ProductPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [categories, setCategories] = useState([]);
  const [kg, setKg] = useState('1');
  const [grams, setGrams] = useState('0');
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    fetch('/products.json')
      .then(res => res.json())
      .then(data => {
        const found = data.products.find(p => p.id === Number(id));
        setProduct(found);
        setCategories(data.categories);
      });
  }, [id]);

  const triggerToast = (message) => {
    setToastMessage(message);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const handleWeightChange = (setter, value, max = Infinity) => {
    const onlyNums = value.replace(/[^0-9]/g, '');
    let num = Number(onlyNums);
    if (num > max) num = max;
    setter(num.toString());
  };

  if (!product) return <main className="product-page-container">Завантаження...</main>;

  const currentCat = categories.find(c => c.id === product.categoryId);
  const mainCategoryId = currentCat?.parentId || product.categoryId;
  const totalWeight = Number(kg) + Number(grams) / 1000;

  return (
    <main className={`product-page-container cat-${mainCategoryId}`}>
      {showToast && (
        <div className="custom-toast">
          <div className="toast-content">
            <p>{toastMessage}</p>
          </div>
        </div>
      )}

      <Breadcrumbs categoryId={product.categoryId} categories={categories} productName={product.name} />

      <div className="product-content">
        <div className="product-image-section">
          <img src={product.image} alt={product.name} className="main-product-image" />
        </div>

        <div className="product-info-section">
          <button className="back-button" onClick={() => navigate(-1)}>← Назад</button>
          <h1>{product.name}</h1>
          <h2 className="price-text">{product.price} грн/кг</h2>
          <p className="product-description">{product.description}</p>

          <div className="weight-selector-container">
            <div className="weight-input-group">
              <label>Кілограми</label>
              <input
                type="text"
                inputMode="decimal"
                value={kg}
                onChange={(e) => handleWeightChange(setKg, e.target.value)}
                placeholder="0"
              />
            </div>
            <div className="weight-input-group">
              <label>Грами</label>
              <input
                type="text"
                inputMode="decimal"
                value={grams}
                onChange={(e) => handleWeightChange(setGrams, e.target.value, 999)}
                placeholder="0"
              />
            </div>
          </div>

          <div className="total-weight-display">
            Разом: <strong>{totalWeight.toFixed(3)} кг</strong>
          </div>

          <button
            className={`btn-add-to-cart ${showToast ? 'disabled' : ''}`}
            disabled={showToast}
            onClick={() => {
              if (totalWeight <= 0) {
                triggerToast("⚠️ Оберіть вагу товару!");
                return;
              }
              addToCart(product, totalWeight);
              triggerToast(`✅ ${product.name} (${totalWeight.toFixed(3)} кг) додано!`);
            }}
          >
            {showToast ? 'Обробка...' : 'Додати в кошик'}
          </button>
        </div>
      </div>
    </main>
  );
};

export default ProductPage;
