import { PersonsPage } from "@/app/components/Persons/PersonsPage";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "افراد",
};
const page = () => <PersonsPage />;
export default page;
