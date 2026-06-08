import { BuyInvoicesPage } from "@/app/components/Invoice/BuyInvoicesPage";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "فاکتور خریدها",
};

const page = () => <BuyInvoicesPage />;
export default page;
