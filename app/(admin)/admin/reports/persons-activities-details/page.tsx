import { PersonsActivitiesDetailsPage } from "@/app/components/Reports/PersonsActivitiesDetails";

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "معین شخص",
};
const page = () => <PersonsActivitiesDetailsPage />;
export default page;
