import { ParameterGroupsPage } from "@/app/components/ParameterGroups/ParameterGroupsPage";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "دسته بندی پارامترها",
};

const page = () => <ParameterGroupsPage />;
export default page;
