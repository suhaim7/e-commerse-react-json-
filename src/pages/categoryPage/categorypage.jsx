import React, { useEffect, useState } from "react";
import "./categorypage.css";

const Categories = () => {
  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState("All");

  useEffect(() => {
    fetch("http://localhost:3001/products")
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  const categories = ["All", "Bags", "Accessories", "Jackets"];

  const filteredProducts =
    filtered === "All"
      ? products
      : products.filter(p => p.category === filtered);

  return (
    <div className="categories-wrapper">
      <h1>Shop by Category</h1>

      {/* Category Tabs */}
      <div className="category-tabs">
        {categories.map(cat => (
          <button
            key={cat}
            className={filtered === cat ? "active" : ""}
            onClick={() => setFiltered(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Products */}
      <div className="category-grid">
        {filteredProducts.map(item => (
          <div className="category-card" key={item.id}>
            <img src={item.image} alt={item.title} />
            <h4>{item.title}</h4>
            <p>${item.price}</p>
          </div>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <p className="no-products">No products found</p>
      )}
    </div>
  );
};

export default Categories;
