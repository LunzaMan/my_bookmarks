import { LogOutIcon } from "lucide-react";
import { DropdownMenuItem } from "./ui/dropdown-menu";
import { useLogoutUserMutation } from "@/features/auth/authApi";
import { useDispatch } from "react-redux";
import { logout } from "@/features/auth/authSlice";
import { useNavigate } from "react-router";


const LogoutMenuItem = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [logoutUser, { isError, error, isSuccess }] = useLogoutUserMutation();

  const handleLogout = async () => {

    try {
      await logoutUser({});

      dispatch(logout());
    } catch (err) {
      console.log(err);
      isError ? error : null;
    }

    if (isSuccess) {
      navigate("/");
    }
  }
  return (
    <DropdownMenuItem onClick={() => {
      handleLogout()
    }}>
      <LogOutIcon />
      Logout
    </DropdownMenuItem>
  )
};

export default LogoutMenuItem;
