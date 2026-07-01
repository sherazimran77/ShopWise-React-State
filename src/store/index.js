// configureStore ties all slices together into one Redux store.
// Wrap <App /> with <Provider store={store}> in main.jsx so
// every component in the tree can access it via useSelector/useDispatch.

import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./cartSlice";

export const store = configureStore({
  reducer: {
    cart: cartReducer,
  },
});
