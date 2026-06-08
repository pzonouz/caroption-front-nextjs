import { ProductActivitiesDetails } from "@/app/components/Reports/ProductActivitiesDetails";
import { GetCookieHeaders } from "@/app/serverUtils";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "معین کالا",
};

const page = async ({
  params,
}: {
  params: Promise<{ product_id: string; from_date: string; to_date: string }>;
}) => {
  const cookieHeaders = await GetCookieHeaders();
  const { product_id, from_date, to_date } = await params;
  const productRes = await fetch(
    `${process.env.BACKEND_URL}/products/${product_id}`,
    {
      headers: { Cookie: cookieHeaders },
    },
  );
  const product = await productRes.json();
  const detailsRes = await fetch(
    `${process.env.BACKEND_URL}/reports/product_activities_details/${product_id}/${from_date?.split("T")?.[0]}/${to_date?.split("T")?.[0]}`,
    {
      headers: { Cookie: cookieHeaders },
    },
  );
  const details = await detailsRes.json();
  return <ProductActivitiesDetails details={details} product={product} />;
};
export default page;
