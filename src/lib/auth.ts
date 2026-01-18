import { cookies } from "next/headers";

export const AUTH_COOKIE = "mlc_session";

export async function isAuthedServer(): Promise<boolean> {
  const store = await cookies();
  const c = store.get(AUTH_COOKIE)?.value;
  return c === "1";
}

export async function setAuthedCookie() {
  const store = await cookies();
  store.set(AUTH_COOKIE, "1", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 8,
  });
}

export async function clearAuthedCookie() {
  const store = await cookies();
  store.set(AUTH_COOKIE, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
}
