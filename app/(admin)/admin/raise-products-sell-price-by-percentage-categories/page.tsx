import { RaiseProductsSellPriceByPercentageAndCategories } from "@/app/components/Products/RaiseProductsSellPriceByPercentageAndCategories";
import { Box } from "@mui/material";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "افزایش درصدی کالا",
};

const page = () => (
  <Box className="mt-20 px-10">
    <RaiseProductsSellPriceByPercentageAndCategories />
  </Box>
);
export default page;
