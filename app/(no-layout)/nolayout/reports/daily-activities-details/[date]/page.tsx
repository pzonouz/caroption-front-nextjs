import { DailyActivitiesDetails } from "@/app/components/Reports/DailyActivitiesDetails";
import { GetCookieHeaders } from "@/app/serverUtils";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "دفتر روزنامه",
};

const page = async ({ params }: { params: Promise<{ date: string }> }) => {
  const { date } = await params;
  const cookieHeaders = await GetCookieHeaders();
  const parsedDate = date.split("T")[0];
  const dailiesRes = await fetch(
    `${process.env.BACKEND_URL}/reports/daily_activities_details/${parsedDate}`,
    { headers: { Cookie: cookieHeaders } },
  );
  const dailies = await dailiesRes.json();
  return <DailyActivitiesDetails details={dailies} date={date} />;
};
export default page;
