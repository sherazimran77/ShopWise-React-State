// ============================================================
// ZUSTAND — Topic 3
// ============================================================
// Zustand is a lightweight alternative to Redux. It needs zero
// boilerplate — no Provider, no actions, no reducers. You just
// create a store with `create()`, define your state and the
// functions that update it, and call the hook anywhere.
//
// We use Zustand here for order history because it is simpler
// than Redux for a small, self-contained piece of state.
// ============================================================

import { create } from "zustand";

const useOrderStore = create((set) => ({
  orders: [], // list of placed orders

  // Called when the user clicks "Place Order" in the cart.
  // Each order gets a timestamp id and stores a snapshot of
  // the cart items so the history never changes after checkout.
  placeOrder: (cartItems, total) =>
    set((state) => ({
      orders: [
        {
          id: Date.now(),
          items: cartItems,
          total,
          date: new Date().toLocaleString("en-PK", {
            dateStyle: "medium",
            timeStyle: "short",
          }),
        },
        ...state.orders,
      ],
    })),
}));

export default useOrderStore;
