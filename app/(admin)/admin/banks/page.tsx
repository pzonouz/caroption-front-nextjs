import { BanksPage } from "@/app/components/Banks/BankPage";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "بانکها",
};

const page = () => <BanksPage />;
export default page;
