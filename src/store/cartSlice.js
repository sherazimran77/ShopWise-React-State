// ============================================================
// REDUX TOOLKIT — Topic 2
// ============================================================
// Redux is best for complex state that many parts of the app
// read and update — like a shopping cart. Redux Toolkit (RTK)
// is the modern, simpler way to write Redux (no boilerplate).
//
// Key concepts used here:
//   createSlice  — combines actions + reducer in one place
//   configureStore (in store/index.js) — creates the store
//   useSelector  — reads state in a component
//   useDispatch  — sends actions to change state
// ============================================================

import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: [], // [{ ...product, quantity: N }]
  },
  reducers: {
    // Add item to cart, or increase quantity if already there
    addToCart(state, action) {
      const existing = state.items.find((i) => i.id === action.payload.id);
      if (existing) {
        existing.quantity += 1;
      } else {
        state.items.push({ ...action.payload, quantity: 1 });
      }
    },

    // Decrease quantity; remove item if quantity hits 0
    removeFromCart(state, action) {
      const existing = state.items.find((i) => i.id === action.payload);
      if (!existing) return;
      if (existing.quantity === 1) {
        state.items = state.items.filter((i) => i.id !== action.payload);
      } else {
        existing.quantity -= 1;
      }
    },

    // Delete item completely regardless of quantity
    deleteFromCart(state, action) {
      state.items = state.items.filter((i) => i.id !== action.payload);
    },

    // Wipe the whole cart (e.g. after checkout)
    clearCart(state) {
      state.items = [];
    },
  },
});

export const { addToCart, removeFromCart, deleteFromCart, clearCart } = cartSlice.actions;

// Selector helpers — compute derived values outside components
export const selectCartItems = (state) => state.cart.items;
export const selectCartCount = (state) =>
  state.cart.items.reduce((sum, i) => sum + i.quantity, 0);
export const selectCartTotal = (state) =>
  state.cart.items.reduce((sum, i) => sum + i.price * i.quantity, 0);

export default cartSlice.reducer;
