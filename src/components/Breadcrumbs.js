import React from 'react';
import { Link } from 'react-router-dom';
import './Breadcrumbs.css';

const Breadcrumbs = ({ categoryId, categories, productName }) => {
  const getCategoryPath = (id) => {
    const path = [];
    let currentId = id;

    while (currentId !== null && currentId !== undefined) {
      const targetId = Number(currentId);
      const category = categories.find(cat => cat.id === targetId);

      if (category) {
        path.unshift(category);
        currentId = category.parentId;
      } else {
        break;
      }
    }

    return path;
  };

  const pathSteps = getCategoryPath(categoryId);

  return (
    <nav className="breadcrumbs">
      <Link to="/" className="breadcrumbs-link">
        Головна
      </Link>

      <span className="breadcrumbs-separator">/</span>

      <Link to="/products" className="breadcrumbs-link">
        Каталог
      </Link>

      {pathSteps.map((cat) => (
        <span key={cat.id}>
          <span className="breadcrumbs-separator">/</span>

          <Link
            to={
              cat.parentId === null
                ? `/products?category=${cat.id}`
                : `/products?category=${cat.parentId}&subcategory=${cat.id}`
            }
            className="breadcrumbs-link"
          >
            {cat.name}
          </Link>
        </span>
      ))}

      {productName && (
        <>
          <span className="breadcrumbs-separator">/</span>
          <span className="breadcrumbs-current">
            {productName}
          </span>
        </>
      )}
    </nav>
  );
};

export default Breadcrumbs;
