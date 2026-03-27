import { Outlet, Navigate, useLocation } from "react-router-dom";

const PrivateRouter = () => {
  const userName = localStorage.getItem("username");
  const location = useLocation();

  return userName ? (
    <Outlet />
  ) : (
    <Navigate to="/login" state={{ from: location }} replace />
  );
};

export default PrivateRouter;
