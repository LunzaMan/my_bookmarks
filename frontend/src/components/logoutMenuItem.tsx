import { LogOutIcon } from "lucide-react";
import { DropdownMenuItem } from "./ui/dropdown-menu";
import { useLogoutUserMutation } from "@/features/auth/authApi";
import { useDispatch } from "react-redux";
import { logout } from "@/features/auth/authSlice";


const LogoutMenuItem = () => {
  const dispatch = useDispatch();
  const [logoutUser, { isError, error }] = useLogoutUserMutation();

  const handleLogout = async () => {

    try {
      await logoutUser({});

      dispatch(logout());
    } catch (err) {
      console.log(err);
      isError ? error : null;
    }
  }
  return (
    <DropdownMenuItem onClick={() => {
      console.log("pressed")
      handleLogout()
    }}>
      <LogOutIcon />
      Logout
    </DropdownMenuItem>
  )
};

export default LogoutMenuItem;
