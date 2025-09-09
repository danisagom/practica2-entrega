import React from 'react'

const ProductCard = ({ product, addToCart }) => {
  return (


    
    <div style={{  fontSize: "18px",
            flexwrap: "nowrap",
            overflow: "hidden",
             background: "pink", }}>
      <h3>{product.name}</h3>
      <p>Precio: ${product.price}</p>
      <p>{product.isAvailable ? "Disponible" : "No disponible"}</p>
      <button
        onClick={() => addToCart(product)}
        disabled={!product.isAvailable}
      >
        {product.isAvailable ? "Agregar al carrito" : "No disponible"}
      </button>
    </div>
  );
};

export default ProductCard;
