import { Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import ProductsPage from "./pages/ProductsPage";
import PrivateRoute from "./components/Auth/PrivateRoute";

export default function App() {
  return (
    <Routes>
      {/* مسیر پیش‌فرض */}
      <Route path="/" element={<Navigate to="/login" replace />} />

      {/* صفحات عمومی */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      {/* صفحات محافظت‌شده */}
      <Route element={<PrivateRoute />}>
        {/* <Route path="/dashboard" element={<Dashboard />} /> */}
        <Route path="/products" element={<ProductsPage />} />
      </Route>
     

      {/* مسیرهای ناشناخته */}
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}
