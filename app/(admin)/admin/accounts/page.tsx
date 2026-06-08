import { AccountsPage } from "@/app/components/Accounts/AccountsPage";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "سرفصل ها حسابداری",
};

const page = () => <AccountsPage />;
export default page;
