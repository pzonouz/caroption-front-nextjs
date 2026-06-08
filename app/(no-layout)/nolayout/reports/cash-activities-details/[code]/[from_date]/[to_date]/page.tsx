import { CashActivitiesDetails } from "@/app/components/Reports/CashActivitiesDatails";
import { GetCookieHeaders } from "@/app/serverUtils";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "معین صندوق",
};

const page = async ({
  params,
}: {
  params: Promise<{ code: string; from_date: string; to_date: string }>;
}) => {
  const { code, from_date, to_date } = await params;
  const cookieHeaders = await GetCookieHeaders();
  const cashRes = await fetch(
    `${process.env.BACKEND_URL}/reports/cash_activities_details/${code}/${from_date}/${to_date}`,
    {
      headers: { Cookie: cookieHeaders },
    },
  );
  const cash = await cashRes.json();
  return <CashActivitiesDetails details={cash} />;
};
export default page;
