import { VouchersPage } from "@/app/components/Voucher/VouchersPage";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "اسناد",
};

const page = () => <VouchersPage />;
export default page;
