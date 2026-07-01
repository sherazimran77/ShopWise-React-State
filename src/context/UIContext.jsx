// ============================================================
// CONTEXT API — Topic 1
// ============================================================
// Context solves "prop drilling" — passing data through many
// components just to reach a deeply nested child. Instead, we
// create a "global container" that any component can read from
// directly, without passing props at every level.
//
// We use Context here for UI state (page, search, category)
// because it is lightweight and doesn't change very often.
// ============================================================

import { createContext, useContext, useState } from "react";

// Step 1 — Create the context (an empty box for now)
const UIContext = createContext();

// Step 2 — Provider wraps the whole app and "provides" the values
export function UIProvider({ children }) {
  const [page, setPage] = useState("shop");       // 'shop' | 'cart' | 'orders'
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  return (
    <UIContext.Provider value={{ page, setPage, search, setSearch, category, setCategory }}>
      {children}
    </UIContext.Provider>
  );
}

// Step 3 — Custom hook so any component can consume context
// easily: const { page, setPage } = useUI();
export function useUI() {
  return useContext(UIContext);
}
