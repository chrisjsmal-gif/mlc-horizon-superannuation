import { cookies } from "next/headers";

export const AUTH_COOKIE = "mlc_session";

export function isAuthedServer(): boolean {
  const c = cookies().get(AUTH_COOKIE)?.value;
  return c === "1";
}

export function setAuthedCookie() {
  cookies().set(AUTH_COOKIE, "1", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 8, // 8 hours
  });
}

export function clearAuthedCookie() {
  cookies().set(AUTH_COOKIE, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
}
