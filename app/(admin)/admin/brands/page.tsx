import { BrandsPage } from "@/app/components/Brands/BrandsPage";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "برندها",
};

const page = () => <BrandsPage />;
export default page;
