import { StrictMode } from "react";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import { createRoot } from "react-dom/client";
import "./index.css";
import TanstackProvider from "./QueryClientProvider.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <TanstackProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </TanstackProvider>
  </StrictMode>
);