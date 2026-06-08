import { cookies } from "next/headers";

export const GetCookieHeaders = async () => {
  const cookieStore = await cookies();
  const tokenCookie = cookieStore.get("token");
  const cookieString = tokenCookie
    ? `${tokenCookie.name}=${tokenCookie.value}`
    : "";
  return cookieString;
};
