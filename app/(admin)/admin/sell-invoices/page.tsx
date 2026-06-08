import { SellInvoicesPage } from "@/app/components/Invoice/SellInvoicesPage";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "فاکتورهای فروش",
};

const page = () => <SellInvoicesPage />;
export default page;
