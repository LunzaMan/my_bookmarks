import type { RootState } from "@/store";
import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router"


const ProtectedRoute = () => {

  const { isAuthenticated } = useSelector((state: RootState) => state.auth);

  console.log(isAuthenticated);

  if (!isAuthenticated) {

    return (
      <Navigate to="/" replace />
    )
  }


  return <Outlet />
}

export default ProtectedRoute;

