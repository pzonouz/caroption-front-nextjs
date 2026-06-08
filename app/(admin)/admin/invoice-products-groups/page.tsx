import { InvoiceProductsGroupsPage } from "@/app/components/InvoiceProductsGroups/InvoiceProductsGroupsPage";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "گروههای کالایی فاکتور",
};
const page = () => <InvoiceProductsGroupsPage />;

export default page;
