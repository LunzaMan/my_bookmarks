import type { RootState } from "@/store"
import { useSelector } from "react-redux"
import { Navigate, Outlet } from "react-router"


const GuestRoute = () => {

  const { isAuthenticated } = useSelector((state: RootState) => state.auth)

  console.log(isAuthenticated)

  if (isAuthenticated) {
    <Navigate to="/home" replace />
  }
  return <Outlet />
}

export default GuestRoute;
