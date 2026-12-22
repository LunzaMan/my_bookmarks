import { useLogoutUserMutation } from "./authApi";

export const handleLogout = async () => {
  const [logoutUser] = useLogoutUserMutation();

  try {
    const message = await logoutUser({});

    console.log(message);
  } catch (err) {
    console.log(err);
  }
};
