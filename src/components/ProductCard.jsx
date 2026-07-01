// ProductCard is a "dumb" component — it receives the product
// via props and dispatches a Redux action when "Add to Cart" is clicked.

import { ShoppingCart, Star } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart, selectCartItems } from "../store/cartSlice";

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  const cartItems = useSelector(selectCartItems);

  // Check if this product is already in the cart
  const cartItem = cartItems.find((i) => i.id === product.id);
  const inCart = !!cartItem;

  function handleAdd() {
    dispatch(addToCart(product)); // Redux action dispatch
  }

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow flex flex-col p-5 gap-3">
      
      {/* Product emoji "image" */}
      <div className="flex items-center justify-center bg-gray-50 rounded-xl h-28 text-6xl select-none">
        {product.emoji}
      </div>

      {/* Info */}
      <div className="flex-1 flex flex-col gap-1">
        <span className="text-xs font-medium text-brand-500 uppercase tracking-wide">
          {product.category}
        </span>
        <h3 className="font-semibold text-gray-900 leading-snug">{product.name}</h3>

        {/* Rating */}
        <div className="flex items-center gap-1 text-amber-400 text-sm">
          <Star size={13} fill="currentColor" />
          <span className="text-gray-600 text-xs">
            {product.rating} ({product.reviews})
          </span>
        </div>
      </div>

      {/* Price + Add button */}
      <div className="flex items-center justify-between pt-2 border-t border-gray-50">
        <span className="font-display text-lg font-semibold text-gray-900">
          ₨ {product.price.toLocaleString()}
        </span>

        <button
          onClick={handleAdd}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-semibold transition-all
            ${inCart
              ? "bg-green-100 text-green-700"
              : "bg-brand-500 hover:bg-brand-600 text-white active:scale-95"
            }`}
        >
          <ShoppingCart size={14} />
          {inCart ? `In Cart (${cartItem.quantity})` : "Add"}
        </button>
      </div>
    </div>
  );
}
