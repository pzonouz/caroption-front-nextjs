import { ChecksPage } from "@/app/components/Checks/ChecksPage";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "چکها",
};

const page = () => <ChecksPage />;
export default page;
