import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

const Header = () => {
  return (
    <header className="header-container">
      <div className="logo">
        <Link to="/">Fresh Garden</Link>
      </div>

      <nav className="nav-menu">
        <ul>
          <li>
            <Link to="/">Головна</Link>
          </li>
          <li>
            <Link to="/products">Каталог</Link>
          </li>
          <li>
            <Link to="/checkout">Кошик</Link>
          </li>
        </ul>
      </nav>

      <div className="header-spacer"></div>
    </header>
  );
};

export default Header;
