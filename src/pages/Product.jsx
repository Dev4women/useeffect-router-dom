import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const Product = ({ cart, setCart }) => {
  const { id } = useParams();
  const [product, setProduct] = useState({});
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const getData = async () => {
      const { data } = await axios.get(`https://dummyjson.com/products/${id}`);
      setProduct(data);
    };
    getData();
  }, []);

  const discountPrice = product.price - (product.price * product.discountPercentage) / 100;

  const addToCart = () => {
    const inCart = cart.find((el) => el.id === product.id);
    if (inCart) {
      setCart(cart.map((el) =>
        el.id === product.id
          ? { ...el, quantity: el.quantity + quantity }
          : el
      ));
    } else {
      setCart([...cart, { ...product, discountPrice, quantity }]);
    }
  };

  return (
    <section className="flex items-center justify-between px-12 h-screen">
      <img
        src={product.images && product.images[0]}
        alt={product.title}
        className="w-1/3 object-cover drop-shadow"
      />
      <div className="flex flex-col gap-4 w-1/2">
        <h1 className="text-3xl font-semibold">{product.title}</h1>
        <span className="text-gray-500 uppercase">{product.category}</span>
        <p className="text-gray-500">{product.description}</p>
        <div className="flex items-center gap-4">
          <span className="text-orange-600 text-2xl italic font-semibold">
            ${discountPrice.toFixed ? discountPrice.toFixed(2) : ""}
          </span>
          <span className="text-gray-500 line-through text-xl">
            ${product.price}
          </span>
        </div>
        <p className="font-semibold">{product.availabilityStatus}</p>

        {/* Quantité */}
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 border border-gray-200 rounded-lg px-4 py-2 w-fit">
            <button onClick={() => setQuantity(quantity > 1 ? quantity - 1 : 1)} className="font-bold text-lg">-</button>
            <span className="font-semibold w-6 text-center">{quantity}</span>
            <button onClick={() => setQuantity(quantity + 1)} className="font-bold text-lg">+</button>
          </div>
          <button
            onClick={addToCart}
            className="bg-orange-600 text-white px-8 py-2 rounded-lg font-semibold hover:opacity-75 transition flex-1"
          >
            Add to cart
          </button>
        </div>
      </div>
    </section>
  );
};

export default Product;
