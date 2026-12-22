type userRole = "user" | "admin";

export interface User {
  username: string;
  email: string;
  role: userRole;
}
