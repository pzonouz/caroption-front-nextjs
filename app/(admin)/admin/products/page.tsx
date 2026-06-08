import { ProductsPage } from "@/app/components/Products/ProductsPage";
import { GetCookieHeaders } from "@/app/serverUtils";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "کالاها",
};
const page = async () => {
  const cookieHeadrs = await GetCookieHeaders();
  const settingsRes = await fetch(`${process.env.BACKEND_URL}/settings`, {
    cache: "no-cache",
    headers: { Cookie: cookieHeadrs },
  });
  const settings: any[] = await settingsRes.json();
  const avvalDoreh =
    settings?.find((s) => s.key == "AVVAL_DOREH").value == "YES" ? true : false;
  return <ProductsPage avvalDoreh={avvalDoreh} />;
};
export default page;
