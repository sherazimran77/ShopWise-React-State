// App.jsx — the root component.
// It renders the current "page" based on Context state.
// All providers (Redux + Context) are applied in main.jsx.

import Navbar from "./components/Navbar";
import ShopPage from "./pages/ShopPage";
import CartPage from "./pages/CartPage";
import OrdersPage from "./pages/OrdersPage";
import { useUI } from "./context/UIContext";

export default function App() {
  const { page } = useUI(); // Context API — which page to show

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main>
        {page === "shop" && <ShopPage />}
        {page === "cart" && <CartPage />}
        {page === "orders" && <OrdersPage />}
      </main>

      {/* Footer — tiny recap so you remember what manages what */}
      <footer className="border-t border-gray-100 mt-12 py-6 text-center text-xs text-gray-400">
        <p>
          <span className="font-medium text-gray-500">Context API</span> → page & filters &nbsp;·&nbsp;
          <span className="font-medium text-gray-500">Redux</span> → cart &nbsp;·&nbsp;
          <span className="font-medium text-gray-500">Zustand</span> → orders
        </p>
        <p className="mt-1">ShopWise — React State Management Project</p>
      </footer>
    </div>
  );
}
