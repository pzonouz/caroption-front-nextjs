import { BankActivitiesDetails } from "@/app/components/Reports/BankActivitiesDetails";
import { bankType } from "@/app/schemas";
import { GetCookieHeaders } from "@/app/serverUtils";

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "معین بانک",
};

const page = async ({
  params,
}: {
  params: Promise<{ bank_id: string; from_date: string; to_date: string }>;
}) => {
  const cookieHeaders = await GetCookieHeaders();
  const { bank_id, from_date, to_date } = await params;
  const bankRes = await fetch(`${process.env.BACKEND_URL}/banks/${bank_id}`, {
    headers: { Cookie: cookieHeaders },
  });
  const bank: bankType = await bankRes.json();
  const detailsRes = await fetch(
    `${process.env.BACKEND_URL}/reports/bank_activities_details/${bank_id}/${from_date}/${to_date}`,
    { headers: { Cookie: cookieHeaders } },
  );
  const details = await detailsRes.json();
  return <BankActivitiesDetails details={details} bank={bank} />;
};
export default page;
