import { Navigate, Outlet } from "react-router-dom";

export default function PrivateRoute() {
  const isAuth = !!localStorage.getItem("token"); // بررسی وجود توکن
  return isAuth ? <Outlet /> : <Navigate to="/login" replace />;

}
