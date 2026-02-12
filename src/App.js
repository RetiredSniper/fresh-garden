import React from 'react';
import { Routes, Route } from 'react-router-dom';

import Header from './components/Header';
import HomePage from './pages/home-page/HomePage';
import ProductsPage from './pages/products-page/ProductsPage';
import ProductPage from './pages/product-page/ProductPage';
import CheckoutPage from './pages/checkout-page/CheckoutPage';
import { CartProvider } from './components/CartContext';
import ConfirmationPage from './pages/confirmation-page/ConfirmationPage';

function App() {
  return (
    <>
    <CartProvider>
      <Header />  
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/product/:id" element={<ProductPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/confirmation" element={<ConfirmationPage />} />
      </Routes>
    </CartProvider>
    </>
  );
}

export default App;