import { FinancialOperationsPage } from "@/app/components/FinancialOperations/FinancialOperationsPage";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "عملیات مالی",
};

const page = () => <FinancialOperationsPage />;
export default page;
