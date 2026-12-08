import { Route, Routes } from "react-router-dom";
import { HomePage } from "./features/catalog/pages/HomePage";
import { CatalogPage } from "./features/catalog/pages/CatalogPage";
import { BooksPage } from "./features/catalog/pages/BooksPage";
import { ProductDetailPage } from "./features/catalog/pages/ProductDetailPage";
import { CheckoutPage } from "./features/cart/pages/CheckoutPage";
import { MainLayout } from "./layouts/MainLayout";

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/products" element={<CatalogPage />} />
        <Route path="/products/:id" element={<ProductDetailPage />} />
        <Route path="/product/:id" element={<ProductDetailPage />} />
        <Route path="/instruments" element={<CatalogPage mode="instruments" />} />
        <Route path="/typodonts" element={<CatalogPage mode="typodonts" />} />
        <Route path="/books" element={<BooksPage />} />
        <Route path="/cart" element={<CheckoutPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="*" element={<HomePage />} />
      </Route>
    </Routes>
  );
}
