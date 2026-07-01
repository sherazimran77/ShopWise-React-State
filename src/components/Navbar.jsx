// Navbar reads from TWO state managers at once:
//   - Context API  → current page (to highlight active link)
//   - Redux        → cart item count (badge number)
// This shows how Context and Redux can live side-by-side.

import { ShoppingCart, Store, ClipboardList } from "lucide-react";
import { useUI } from "../context/UIContext";
import { useSelector } from "react-redux";
import { selectCartCount } from "../store/cartSlice";

export default function Navbar() {
  const { page, setPage } = useUI();         // from Context API
  const cartCount = useSelector(selectCartCount); // from Redux

  const links = [
    { id: "shop", label: "Shop", icon: Store },
    { id: "orders", label: "Orders", icon: ClipboardList },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">

        {/* Logo */}
        <button onClick={() => setPage("shop")} className="flex items-center gap-2">
          <span className="text-2xl">🛍️</span>
          <span className="font-display text-xl font-semibold text-gray-900">ShopWise</span>
        </button>

        {/* Nav links */}
        <nav className="flex items-center gap-1">
          {links.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setPage(id)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all
                ${page === id
                  ? "bg-brand-500 text-white"
                  : "text-gray-500 hover:text-gray-900 hover:bg-gray-100"
                }`}
            >
              <Icon size={16} />
              <span className="hidden sm:inline">{label}</span>
            </button>
          ))}

          {/* Cart button with Redux-powered badge */}
          <button
            onClick={() => setPage("cart")}
            className={`relative flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all
              ${page === "cart"
                ? "bg-brand-500 text-white"
                : "text-gray-500 hover:text-gray-900 hover:bg-gray-100"
              }`}
          >
            <ShoppingCart size={16} />
            <span className="hidden sm:inline">Cart</span>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {cartCount > 9 ? "9+" : cartCount}
              </span>
            )}
          </button>
        </nav>
      </div>
    </header>
  );
}
