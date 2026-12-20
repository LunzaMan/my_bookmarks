export const cookieOptions = {
  httpOnly: true,
  secure: false,
  sameSite: "lax",
  maxAge: 14 * 24 * 60 * 60 * 1000,
  path: "/",
};
