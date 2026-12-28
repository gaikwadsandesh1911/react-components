import { useState } from "react";

const products = [
  { id: 1, name: "iPhone 16", price: 79900 },
  { id: 2, name: "Samsung Galaxy S25", price: 74999 },
  { id: 3, name: "Nike Air Max", price: 8999 },
  { id: 4, name: "Headphones", price: 2999 },
];

// const cart = [
//   {
//     id: 1,
//     name: "iPhone 16",
//     price: 79900,
//     quantity: 2
//   }
// ];

export default function AddToCart() {
  const [cart, setCart] = useState([]);

  function AddToCart(product) {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  }

  function incQuantity(id) {
    setCart((prev) =>
      prev.map((item) =>
        item.id == id ? { ...item, quantity: item.quantity + 1 } : item,
      ),
    );
  }

  function decQuantity(id) {
    setCart((prev) =>
      prev.map((item) =>
        item.id == id ? { ...item, quantity: item.quantity - 1 } : item,
      ),
    );
  }

  function removeFromCart(id) {
    setCart((prev) => prev.filter((item) => item.id != id));
  }

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  return (
    <div className="p-4">
      <div className="max-w-lg p-4 mx-auto">
        <div>
          <h2 className="text-center text-2xl p-4 mb-4">Shopping Cart</h2>
          <div className="grid gap-2 grid-cols-1 sm:grid-cols-2">
            {products.map((product) => (
              <div
                key={product.id}
                className="border border-gray-300 rounded-lg p-4"
              >
                <h3 className="font-semibold text-lg">{product.name}</h3>
                <p className="my-2">₹{product.price}</p>
                <button
                  className="bg-blue-600 text-white px-4 py-2 rounded cursor-pointer"
                  onClick={() => AddToCart(product)}
                >
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
        </div>
        {/* cart */}
        <div className="border border-gray-500 rounded-lg p-4 mt-10">
          <div>
            <h2 className="text-xl font-semibold mb-4">Cart</h2>
          </div>
          {cart.length == 0 ? (
            <div className="bg-amber-200 p-4 text-gray-400 rounded-l-lg text-center">
              No Items in cart
            </div>
          ) : (
            <div>
              <div>
                <h2>Cart Total: ( {totalPrice} )</h2>
              </div>
              <div className="grid gap-2 grid-cols-1 sm:grid-cols-2 mt-4">
                {cart.map((item) => (
                  <div
                    key={item.id}
                    className="border border-gray-300 rounded-lg p-4"
                  >
                    <h4 className="text-xl my-3">{item.name}</h4>
                    <p className="my-3">price: {item.price}</p>
                    <div className="flex items-center gap-2 flex-wrap">
                      <button
                        className="bg-gray-400  w-8 h-8 rounded-full flex items-center justify-center font-semibold text-lg cursor-pointer disabled:bg-gray-200"
                        onClick={() => incQuantity(item.id)}
                        disabled={item.quantity == 5}
                      >
                        +
                      </button>
                      <span>quantity: {item.quantity}</span>
                      <button
                        className="bg-gray-400 w-8 h-8 rounded-full flex items-center justify-center font-semibold text-lg cursor-pointer disabled:bg-gray-200"
                        onClick={() => decQuantity(item.id)}
                        disabled={item.quantity == 1}
                      >
                        -
                      </button>
                    </div>
                    <button
                      className="my-3 bg-red-500 text-white px-4 py-1 w-full rounded-md cursor-pointer"
                      onClick={() => removeFromCart(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
