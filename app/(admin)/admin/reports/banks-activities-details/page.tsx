import { BanksActivitiesDetailsPage } from "@/app/components/Reports/BanksActivitiesDetailsPage";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "معین بانک",
};

const page = () => <BanksActivitiesDetailsPage />;
export default page;
