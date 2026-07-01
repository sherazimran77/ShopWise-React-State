// OrdersPage reads from Zustand store — shows all past orders.
// No Redux or Context needed here, showing how Zustand can work
// completely independently for a self-contained feature.

import useOrderStore from "../store/useOrderStore";
import { useUI } from "../context/UIContext";
import { Package } from "lucide-react";

export default function OrdersPage() {
  const orders = useOrderStore((s) => s.orders); // Zustand
  const { setPage } = useUI();                   // Context API

  if (orders.length === 0) {
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <h1 className="font-display text-3xl font-semibold text-gray-900 mb-8">My Orders</h1>
        <div className="text-center py-24 text-gray-400">
          <p className="text-5xl mb-4">📦</p>
          <p className="font-medium text-gray-500">No orders yet</p>
          <p className="text-sm mt-1">Place an order first!</p>
          <button
            onClick={() => setPage("shop")}
            className="mt-6 px-5 py-2 bg-brand-500 text-white rounded-lg text-sm font-semibold hover:bg-brand-600 transition-colors"
          >
            Start Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-6">
        <h1 className="font-display text-3xl font-semibold text-gray-900">My Orders</h1>
        <p className="text-gray-500 text-sm mt-1">{orders.length} order{orders.length !== 1 ? "s" : ""} placed</p>
      </div>

      <div className="flex flex-col gap-4">
        {orders.map((order, index) => (
          <div key={order.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">

            {/* Order header */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Package size={16} className="text-brand-500" />
                <span className="font-semibold text-gray-900 text-sm">
                  Order #{orders.length - index}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs text-gray-400">{order.date}</span>
                <span className="bg-green-100 text-green-700 text-xs font-semibold px-2 py-0.5 rounded-full">
                  Delivered ✓
                </span>
              </div>
            </div>

            {/* Items */}
            <div className="flex flex-col gap-2 mb-4">
              {order.items.map((item) => (
                <div key={item.id} className="flex items-center gap-3 text-sm text-gray-600">
                  <span className="text-xl">{item.emoji}</span>
                  <span className="flex-1">{item.name}</span>
                  <span className="text-gray-400">x{item.quantity}</span>
                  <span className="font-medium text-gray-900">
                    ₨ {(item.price * item.quantity).toLocaleString()}
                  </span>
                </div>
              ))}
            </div>

            {/* Total */}
            <div className="border-t border-gray-100 pt-3 flex justify-between">
              <span className="text-sm text-gray-500">Total paid</span>
              <span className="font-display font-semibold text-gray-900">
                ₨ {order.total.toLocaleString()}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
