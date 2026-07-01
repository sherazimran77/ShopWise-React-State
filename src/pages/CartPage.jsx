// CartPage is where all three state managers meet:
//   - Redux      → cart items (read + update)
//   - Zustand    → placeOrder (save to order history)
//   - Context    → setPage (navigate to "orders" after checkout)

import { useDispatch, useSelector } from "react-redux";
import {
  addToCart,
  removeFromCart,
  deleteFromCart,
  clearCart,
  selectCartItems,
  selectCartTotal,
} from "../store/cartSlice";
import useOrderStore from "../store/useOrderStore";
import { useUI } from "../context/UIContext";
import { Trash2, Plus, Minus, ShoppingBag } from "lucide-react";
import { useState } from "react";

export default function CartPage() {
  const dispatch = useDispatch();
  const cartItems = useSelector(selectCartItems);   // Redux
  const total = useSelector(selectCartTotal);       // Redux
  const placeOrder = useOrderStore((s) => s.placeOrder); // Zustand
  const { setPage } = useUI();                      // Context API
  const [ordered, setOrdered] = useState(false);

  function handleCheckout() {
    if (cartItems.length === 0) return;
    placeOrder(cartItems, total);  // save snapshot to Zustand
    dispatch(clearCart());         // clear Redux cart
    setOrdered(true);
    setTimeout(() => {
      setOrdered(false);
      setPage("orders");           // navigate via Context
    }, 1500);
  }

  // Empty cart state
  if (cartItems.length === 0 && !ordered) {
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <h1 className="font-display text-3xl font-semibold text-gray-900 mb-8">Your Cart</h1>
        <div className="text-center py-24 text-gray-400">
          <p className="text-5xl mb-4">🛒</p>
          <p className="font-medium text-gray-500">Your cart is empty</p>
          <p className="text-sm mt-1">Go add some products!</p>
          <button
            onClick={() => setPage("shop")}
            className="mt-6 px-5 py-2 bg-brand-500 text-white rounded-lg text-sm font-semibold hover:bg-brand-600 transition-colors"
          >
            Go to Shop
          </button>
        </div>
      </div>
    );
  }

  // Order placed success flash
  if (ordered) {
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <div className="text-center py-24">
          <p className="text-5xl mb-4">✅</p>
          <p className="font-display text-2xl font-semibold text-gray-900">Order Placed!</p>
          <p className="text-gray-500 text-sm mt-1">Taking you to your orders...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      <h1 className="font-display text-3xl font-semibold text-gray-900 mb-6">Your Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Cart items list */}
        <div className="lg:col-span-2 flex flex-col gap-3">
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex items-center gap-4"
            >
              {/* Emoji */}
              <div className="text-4xl w-14 h-14 flex items-center justify-center bg-gray-50 rounded-xl flex-shrink-0 select-none">
                {item.emoji}
              </div>

              {/* Name + Price */}
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-gray-900 truncate">{item.name}</p>
                <p className="text-sm text-gray-500">₨ {item.price.toLocaleString()} each</p>
              </div>

              {/* Quantity controls — dispatch Redux actions */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => dispatch(removeFromCart(item.id))}
                  className="w-7 h-7 rounded-full border border-gray-200 flex items-center justify-center hover:border-brand-500 hover:text-brand-500 transition-colors"
                >
                  <Minus size={12} />
                </button>
                <span className="w-6 text-center text-sm font-semibold">{item.quantity}</span>
                <button
                  onClick={() => dispatch(addToCart(item))}
                  className="w-7 h-7 rounded-full border border-gray-200 flex items-center justify-center hover:border-brand-500 hover:text-brand-500 transition-colors"
                >
                  <Plus size={12} />
                </button>
              </div>

              {/* Line total */}
              <p className="font-display font-semibold text-gray-900 w-20 text-right text-sm">
                ₨ {(item.price * item.quantity).toLocaleString()}
              </p>

              {/* Delete button */}
              <button
                onClick={() => dispatch(deleteFromCart(item.id))}
                className="text-gray-300 hover:text-red-400 transition-colors ml-1"
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </div>

        {/* Order summary */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 h-fit sticky top-20">
          <h2 className="font-semibold text-gray-900 mb-4">Order Summary</h2>

          <div className="flex flex-col gap-2 text-sm text-gray-600 mb-4">
            <div className="flex justify-between">
              <span>Items ({cartItems.reduce((s, i) => s + i.quantity, 0)})</span>
              <span>₨ {total.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span>Delivery</span>
              <span className="text-green-600 font-medium">Free</span>
            </div>
          </div>

          <div className="border-t border-gray-100 pt-3 mb-5 flex justify-between font-semibold text-gray-900">
            <span>Total</span>
            <span className="font-display text-lg">₨ {total.toLocaleString()}</span>
          </div>

          <button
            onClick={handleCheckout}
            className="w-full flex items-center justify-center gap-2 py-3 bg-brand-500 hover:bg-brand-600 active:scale-95 text-white rounded-xl font-semibold transition-all"
          >
            <ShoppingBag size={16} />
            Place Order
          </button>

          <p className="text-xs text-gray-400 text-center mt-3">
            State saved via Zustand 🐻
          </p>
        </div>
      </div>
    </div>
  );
}
