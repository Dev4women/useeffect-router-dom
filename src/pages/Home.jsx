import React from "react";
import Products from "../components/Products";

const Home = ({ cart, setCart }) => {
  return (
    <div>
      <Products cart={cart} setCart={setCart} />
    </div>
  );
};

export default Home;
