import { Navigate, useLocation } from "react-router-dom";
import { useShop } from "../context/ShopContext";

export default function ProtectedRoute({ children, adminOnly = false }) {
  const { user } = useShop();
  const location = useLocation();
  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname + location.search }} />;
  if (adminOnly && !user.isAdmin) return <Navigate to="/" replace />;
  return children;
}
