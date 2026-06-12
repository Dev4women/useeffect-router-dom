const Cart = ({ cart, setCart }) => {
  const total = cart.reduce((sum, item) => sum + item.discountPrice * item.quantity, 0);

  const handleDelete = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const handleIncrease = (id) => {
    setCart(cart.map((item) =>
      item.id === id ? { ...item, quantity: item.quantity + 1 } : item
    ));
  };

  const handleDecrease = (id) => {
    setCart(cart.map((item) =>
      item.id === id && item.quantity > 1
        ? { ...item, quantity: item.quantity - 1 }
        : item
    ));
  };

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Cart</h1>
      {cart.length === 0 ? (
        <p className="text-gray-500">Your cart is empty.</p>
      ) : (
        <>
          <div className="flex flex-col gap-4">
            {cart.map((item, index) => (
              <div key={index} className="flex items-center gap-4 border border-gray-200 rounded-xl p-4">
                <img src={item.thumbnail} alt={item.title} className="w-20 h-20 object-cover rounded-lg" />
                <div className="flex-1">
                  <h2 className="font-semibold">{item.title}</h2>
                  <p className="text-orange-600 font-bold">
                    ${(item.discountPrice * item.quantity).toFixed(2)}
                  </p>
                </div>
                <div className="flex items-center gap-2 border border-gray-200 rounded-lg px-3 py-1">
                  <button onClick={() => handleDecrease(item.id)} className="font-bold text-lg">-</button>
                  <span className="font-semibold w-6 text-center">{item.quantity}</span>
                  <button onClick={() => handleIncrease(item.id)} className="font-bold text-lg">+</button>
                </div>
                <button
                  onClick={() => handleDelete(item.id)}
                  className="text-red-500 font-semibold text-sm"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
          <div className="mt-8 flex justify-between items-center border-t pt-4">
            <span className="text-xl font-bold">Total</span>
            <span className="text-xl font-bold text-orange-600">${total.toFixed(2)}</span>
          </div>
          <button className="mt-4 w-full bg-orange-600 text-white py-3 rounded-xl font-bold hover:opacity-75 transition">
            Checkout
          </button>
        </>
      )}
    </div>
  );
};

export default Cart;