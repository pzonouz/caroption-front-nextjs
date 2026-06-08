import { ProductsForAccountingPage } from "@/app/components/Products/ProductsForAccountingPage";
import { GetCookieHeaders } from "@/app/serverUtils";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "حسابداری کالاها",
};
const page = async () => {
  const cookieHeader = await GetCookieHeaders();
  const settingsRes = await fetch(`${process.env.BACKEND_URL}/settings`, {
    headers: { Cookie: cookieHeader },
    cache: "no-cache",
  });
  const settings: any[] = await settingsRes.json();
  const avvalDoreh =
    settings?.find((s) => s.key == "AVVAL_DOREH").value == "YES" ? true : false;
  return <ProductsForAccountingPage avvalDoreh={avvalDoreh} />;
};
export default page;
