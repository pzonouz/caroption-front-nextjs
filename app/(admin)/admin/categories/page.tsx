import { CategoriesPage } from "@/app/components/Categories/CategoriesPage";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "دسته بندی ها",
};

const page = () => <CategoriesPage />;
export default page;
