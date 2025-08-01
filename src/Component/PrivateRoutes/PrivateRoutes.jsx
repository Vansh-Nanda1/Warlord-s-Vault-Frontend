
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";

const PrivateRoutes = () => {
  const { isAuthenticated } = useSelector(state => state.user);
  const location = useLocation();

  // If user is logged in and trying to access login page, redirect to profile/dashboard
  if (isAuthenticated && location.pathname === "/login") {
    return <Navigate to="/profile" replace />;
  }

  // If user is not authenticated, redirect to login page
  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
};

export default PrivateRoutes;
