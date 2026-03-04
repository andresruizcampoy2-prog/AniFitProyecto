import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  const logged = localStorage.getItem("logged");

  if (!logged) {
    return <Navigate to="/login" replace />;
  }

  return children;
}