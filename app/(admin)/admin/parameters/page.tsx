import { ParametersPage } from "@/app/components/Parameters/ParametersPage";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "پارامترها",
};
const page = () => <ParametersPage />;
export default page;
