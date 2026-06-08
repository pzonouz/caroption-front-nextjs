import { PersonActivitiesDetails } from "@/app/components/Reports/PersonActivitiesDetails";
import { GetCookieHeaders } from "@/app/serverUtils";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "معین شخص",
};

const page = async ({
  params,
}: {
  params: Promise<{ person_id: string; from_date: string; to_date: string }>;
}) => {
  const { person_id, from_date, to_date } = await params;
  const cookieHeaders = await GetCookieHeaders();
  const personRes = await fetch(
    `${process.env.BACKEND_URL}/persons/${person_id}`,
    {
      headers: { Cookie: cookieHeaders },
    },
  );
  const person = await personRes.json();
  const detailsRes = await fetch(
    `${process.env.BACKEND_URL}/reports/person_activities_details/${person_id}/${from_date.split("T")?.[0]}/${to_date?.split("T")?.[0]}`,
    {
      headers: { Cookie: cookieHeaders },
    },
  );
  const details = await detailsRes.json();
  return <PersonActivitiesDetails details={details} person={person} />;
};
export default page;
