import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../../components/CartContext';
import './CheckoutPage.css';

const CheckoutPage = () => {
  const navigate = useNavigate();
  const { cartItems, totalPrice, removeFromCart, clearCart } = useContext(CartContext);
  const isCartEmpty = cartItems.length === 0;

  const [showToast, setShowToast] = useState(false);

  const [formData, setFormData] = useState({
    lastName: '',
    firstName: '',
    middleName: '',
    phone: '',
    address: '',
    deliveryMethod: 'courier',
    cardNumber: '',
    cardMonth: '',
    cardYear: '',
    cardCvv: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    let newValue = value;

    if (name === 'phone') {
      const onlyNums = value.replace(/[^0-9]/g, '');
      const trimmed = onlyNums.slice(0, 9);

      let formatted = '';
      for (let i = 0; i < trimmed.length; i++) {
        if (i === 2 || i === 5 || i === 7) {
          formatted += ' ';
        }
        formatted += trimmed[i];
      }
      newValue = formatted;
    }

    if (name === 'cardMonth') {
      const onlyNums = value.replace(/[^0-9]/g, '');
      const num = parseInt(onlyNums, 10);
      newValue = num > 12 ? '12' : onlyNums;
    }

    if (name === 'cardYear') {
      const onlyNums = value.replace(/[^0-9]/g, '');
      if (onlyNums.length === 4) {
        const lastTwo = parseInt(onlyNums.slice(-2), 10);
        if (lastTwo < 26) {
          setShowToast(true);
          newValue = '2026';
          setTimeout(() => setShowToast(false), 3000);
        } else {
          newValue = onlyNums;
        }
      } else {
        newValue = onlyNums;
      }
    }

    if (['cardNumber', 'cardCvv'].includes(name)) {
      newValue = value.replace(/[^0-9]/g, '');
    }

    setFormData({ ...formData, [name]: newValue });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isCartEmpty) return;

    const cleanPhone = formData.phone.replace(/\s/g, '');
    const fullPhone = `+380${cleanPhone}`;
    const expiryDate = `${formData.cardMonth}/${formData.cardYear.slice(-2)}`;

    const finalOrder = {
      items: cartItems,
      total: totalPrice,
      customer: { ...formData, phone: fullPhone, cardExpiry: expiryDate }
    };

    console.log('Замовлення прийнято:', finalOrder);
    clearCart();
    navigate('/confirmation');
  };

  return (
    <div className="checkout-page-wrapper">
      <main className="checkout-container">
        {showToast && (
          <div className="custom-toast">
            <div className="toast-content">
              <p>Карта прострочена! Автоматично виправлено на 2026 рік</p>
            </div>
          </div>
        )}

        <h1>Оформлення замовлення</h1>

        <div className="checkout-content">
          <form className="checkout-form" onSubmit={handleSubmit}>
            <section className="form-section">
              <h3>1. Контактні дані</h3>

              <div className="input-group">
                <input
                  type="text"
                  name="lastName"
                  placeholder="Прізвище"
                  required
                  value={formData.lastName}
                  onChange={handleChange}
                />

                <input
                  type="text"
                  name="firstName"
                  placeholder="Ім'я"
                  required
                  value={formData.firstName}
                  onChange={handleChange}
                />

                <input
                  type="text"
                  name="middleName"
                  placeholder="По батькові"
                  required
                  value={formData.middleName}
                  onChange={handleChange}
                />

                <div className="phone-input-wrapper">
                  <span className="phone-prefix">+380</span>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="xx xxx xx xx"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="phone-main-input"
                  />
                </div>
              </div>
            </section>

            <section className="form-section">
              <h3>2. Доставка</h3>

              <div className="input-group">
                <input
                  type="text"
                  name="address"
                  placeholder="Адреса доставки"
                  required
                  value={formData.address}
                  onChange={handleChange}
                />

                <select
                  name="deliveryMethod"
                  value={formData.deliveryMethod}
                  onChange={handleChange}
                >
                  <option value="courier">Кур'єр Fresh Garden</option>
                  <option value="post">Нова Пошта</option>
                  <option value="pickup">Самовивіз</option>
                </select>
              </div>
            </section>

            <section className="form-section">
              <h3>3. Оплата карткою</h3>

              <div className="card-input-wrapper">
                <input
                  type="text"
                  name="cardNumber"
                  placeholder="Номер карти"
                  maxLength="16"
                  required
                  value={formData.cardNumber}
                  onChange={handleChange}
                />

                <div className="card-extra-info">
                  <div className="expiry-date-group">
                    <input
                      type="text"
                      name="cardMonth"
                      placeholder="ММ"
                      maxLength="2"
                      required
                      value={formData.cardMonth}
                      onChange={handleChange}
                    />

                    <span className="date-separator">/</span>

                    <input
                      type="text"
                      name="cardYear"
                      placeholder="РРРР"
                      maxLength="4"
                      required
                      value={formData.cardYear}
                      onChange={handleChange}
                    />
                  </div>

                  <input
                    type="password"
                    name="cardCvv"
                    placeholder="CVV"
                    maxLength="3"
                    required
                    value={formData.cardCvv}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </section>

            <button
              type="submit"
              className={`btn-confirm-order ${isCartEmpty ? 'disabled' : ''}`}
              disabled={isCartEmpty}
            >
              {isCartEmpty
                ? 'Кошик порожній'
                : `Підтвердити замовлення — ${totalPrice.toFixed(2)} грн`}
            </button>
          </form>

          <aside className="order-summary">
            <h3>Ваш кошик</h3>

            {!isCartEmpty && (
              <ul className="summary-list">
                {cartItems.map(item => (
                  <li key={item.id} className="summary-item">
                    <div className="item-info">
                      <span className="item-name">{item.name}</span>
                      <span className="item-details">
                        {item.quantity.toFixed(3)} кг x {item.price} грн
                      </span>
                    </div>

                    <div className="item-actions">
                      <span className="item-total">
                        {(item.quantity * item.price).toFixed(2)} грн
                      </span>

                      <button
                        type="button"
                        onClick={() => removeFromCart(item.id)}
                        className="btn-remove"
                      >
                        ❌
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}

            <div className="total-price-block">
              <span>Разом до сплати:</span>
              <strong>{totalPrice.toFixed(2)} грн</strong>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
};

export default CheckoutPage;
