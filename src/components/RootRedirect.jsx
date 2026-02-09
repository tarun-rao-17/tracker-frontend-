import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const RootRedirect = () => {
  const { isAuthenticated } = useAuth();

  return isAuthenticated ? (
    <Navigate to="/doubts" replace />
  ) : (
    <Navigate to="/login" replace />
  );
};

export default RootRedirect;
