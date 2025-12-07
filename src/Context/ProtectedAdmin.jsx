import { Navigate } from "react-router-dom";
import { useAuth } from "../Context/AuthContext";

const ProtectedAdmin = ({ children }) => {
  const { user, profile, loading } = useAuth();

  if (loading) {
    return (
      <div className="text-white text-center text-2xl p-10">
        Loading...
      </div>
    );
  }

  if (!user) return <Navigate to="/login" replace />;

  if (profile?.role !== "admin") return <Navigate to="/" replace />;

  return children;
};

export default ProtectedAdmin;