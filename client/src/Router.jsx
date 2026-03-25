import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { NavSection } from "./components/NavSection";
import { ProductsSection } from "./components/ProductsSection";
import { ProductDetail } from "./components/ProductDetail";
import AdminPage from "./components/AdminPage";

export const AppRouter = () => {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <div className="App">
            <NavSection />
            <ProductsSection />
          </div>
        }
      />
      <Route path="/product/:productId" element={<ProductDetail />} />
      <Route path="/product" element={<Navigate to="/" replace />} />
      <Route path="/admin" element={<AdminPage />} />
    </Routes>
  );
};

export default AppRouter;
