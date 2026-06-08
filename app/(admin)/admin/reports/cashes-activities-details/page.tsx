import { CashesActivitiesDetailsPage } from "@/app/components/Reports/CashesActivitiesDetailsPage";

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "معین صندوق",
};
const page = () => {
  return <CashesActivitiesDetailsPage />;
};
export default page;
