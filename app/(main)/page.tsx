"use server";

import { Box } from "@mui/material";
import { Blocks } from "../components/shared/Blocks";

const page = async () => {
  const categoriesRes = await fetch(
    `${process.env.BACKEND_URL}/categories_for_blocks`,
    {
      cache: "no-cache",
    },
  );
  const categories = await categoriesRes.json();
  return (
    <Box>
      <Blocks categories={categories} />
    </Box>
  );
};
export default page;
