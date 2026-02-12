import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Breadcrumbs from '../../components/Breadcrumbs';
import './ConfirmationPage.css';

const ConfirmationPage = () => {
  const orderNumber = Math.floor(Math.random() * 10000);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="confirmation-page-wrapper">
      <main className="confirmation-container">
        <div className="breadcrumbs-wrapper">
          <Breadcrumbs
            categoryId={null}
            categories={[]}
            productName="Підтвердження замовлення"
          />
        </div>

        <section className="success-message">
          <div className="success-icon">✅</div>

          <h1 className="success-title">
            Дякуємо за замовлення!
          </h1>

          <p className="order-number-text">
            Ваша заявка №<strong>{orderNumber}</strong> успішно прийнята в обробку.
          </p>

          <p className="manager-info">
            Наш менеджер зв'яжеться з вами найближчим часом для уточнення деталей доставки та способу оплати.
            Ми вже почали збирати ваші найсвіжіші продукти!
          </p>
        </section>

        <section className="confirmation-actions">
          <Link to="/" className="btn-home">
            На головну
          </Link>

          <Link to="/products" className="btn-continue">
            Продовжити покупки
          </Link>
        </section>
      </main>
    </div>
  );
};

export default ConfirmationPage;
