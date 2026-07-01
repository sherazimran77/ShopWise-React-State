// main.jsx — entry point.
// We wrap the whole app in:
//   1. <Provider store={store}>   → makes Redux available everywhere
//   2. <UIProvider>               → makes Context available everywhere
// Order matters: outer wrapper's value is available to all children.

import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import { store } from "./store/index";
import { UIProvider } from "./context/UIContext";
import App from "./App";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Provider store={store}>
      <UIProvider>
        <App />
      </UIProvider>
    </Provider>
  </React.StrictMode>
);
