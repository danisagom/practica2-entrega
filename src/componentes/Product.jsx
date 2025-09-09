import React from 'react'

import { products } from "./products";
import ProductCard from "./ProductCard";

const Products = ({ cart, setCart }) => {
  const addToCart = (product) => setCart([...cart, product]);
  const removeFromCart = (code) => setCart(cart.filter((item) => item.code !== code));

  return (
    <div>
      <h2>Productos</h2>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
        {products.map((product) => (
          <ProductCard key={product.code} product={product} addToCart={addToCart} />
        ))}
      </div>

      <h2>Carrito</h2>
      {cart.length === 0 ? (
        <p>No hay productos en el carrito</p>
      ) : (
        <ul>
          {cart.map((item) => (
            <li key={item.code}>
              {item.name} - ${item.price}{" "}
              <button onClick={() => removeFromCart(item.code)}>Eliminar</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Products;

