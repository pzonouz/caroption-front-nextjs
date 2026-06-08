"use client";

import { SimpleDataGrid } from "@/app/components/Data/SimpleDataGrid";
import { ActionMenu } from "@/app/components/shared/ActionMenu";
import { SortFilterPaginationComponent } from "@/app/components/Data/SortFilterPaginationComponent";
import { Collapsible } from "@/app/components/Surface/Collapsible";
import { useGetCategoriesQuery } from "@/app/lib/api";
import { useAppSelector } from "@/app/lib/hooks";
import { Box, Typography } from "@mui/material";
import { useState } from "react";
import { categoryType } from "@/app/schemas";
import { CreateCategory } from "@/app/components/Categories/CreateCategory";
import { DeleteCategory } from "@/app/components/Categories/DeleteCategory";
import { EditCategory } from "@/app/components/Categories/EditCategory";

export const CategoriesPage = () => {
  const [query, setQuery] = useState<string>("");
  const { data: categories, isLoading } = useGetCategoriesQuery(query);
  const id = useAppSelector((state) => state?.modal?.id);

  const columns: any[] = [
    {
      field: "name",
      headerName: "نام دسته بندی",
      width: 200,
      checked: true,
      order: 1,
    },
    {
      field: "parentName",
      headerName: "والد",
      width: 200,
      checked: true,
      order: 2,
    },
    {
      field: "actions",
      headerName: "عملیات",
      width: 50,
      order: 3,
      renderCell: (row: categoryType) => <ActionMenu id={row?.id} />,
    },
  ];

  const categoryFieldMap = {
    name: { name: "نام" },
    priority: { name: "اولویت" },
    show: { name: "نمایش", isBoolean: true },
  };

  return (
    <div className="pt-12 px-4">
      <Collapsible>
        <Box className="grid place-items-center">
          <Typography
            sx={{ pb: "1rem", fontSize: "1.5rem", fontWeight: "600" }}
          >
            اضافه کردن دسته بندی
          </Typography>
          <CreateCategory />
          {id && <EditCategory />}
          <DeleteCategory />
        </Box>
      </Collapsible>
      <Typography className="text-2xl font-bold text-center">
        دسته بندی ها
      </Typography>
      <SortFilterPaginationComponent<categoryType>
        setQuery={setQuery}
        count={categories?.totalCount ?? 0}
        fieldMap={categoryFieldMap}
      />
      <SimpleDataGrid
        rows={categories?.rows ?? []}
        columns={columns}
        isLoading={isLoading}
      />
    </div>
  );
};
