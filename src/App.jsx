import React, { useState } from "react";
import Products from "./componentes/Product";
import "bootstrap/dist/css/bootstrap.min.css";

const App = () => {
  const [cart, setCart] = useState([]);

  return (
    <div className="container mt-4">
      <h1 className="text-center mb-4">shoping cart</h1>
      <div className="row">
        <Products cart={cart} setCart={setCart} />
      </div>
    </div>
  );
};

export default App;
