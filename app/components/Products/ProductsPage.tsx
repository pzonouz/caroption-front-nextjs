"use client";

import { SimpleDataGrid } from "@/app/components/Data/SimpleDataGrid";
import { SortFilterPaginationComponent } from "@/app/components/Data/SortFilterPaginationComponent";
import { CreateProduct } from "@/app/components/Products/CreateProduct";
import { Deleteproduct } from "@/app/components/Products/DeleteProduct";
import { EditProduct } from "@/app/components/Products/EditProduct";
import { ActionMenu } from "@/app/components/shared/ActionMenu";
import { Collapsible } from "@/app/components/Surface/Collapsible";
import { useGetProductsQuery } from "@/app/lib/api";
import { useAppSelector } from "@/app/lib/hooks";
import { productType } from "@/app/schemas";
import { FormatNumber } from "@/app/utils";
import { Box, Typography } from "@mui/material";
import { format } from "date-fns-jalali";
import { useState } from "react";

export const ProductsPage = ({
  avvalDoreh = false,
}: {
  avvalDoreh?: boolean;
}) => {
  const [query, setQuery] = useState<string>("");
  const { data: products, isFetching } = useGetProductsQuery(query);
  const id = useAppSelector((state) => state?.modal?.id);

  const columns: any[] = [
    {
      field: "name",
      headerName: "نام کالا",
      width: 200,
      checked: true,
      order: 1,
    },
    {
      field: "categoryName",
      headerName: "دسته بندی",
      width: 200,
      checked: false,
      order: 2,
    },
    {
      field: "count",
      headerName: "تعداد اول دوره",
      width: 150,
      transformFunction: FormatNumber,
      checked: false,
      order: 3,
    },
    {
      field: "currentCount",
      headerName: "تعداد",
      width: 100,
      transformFunction: FormatNumber,
      checked: true,
      order: 4,
    },
    {
      field: "sellPrice",
      headerName: "قیمت فروش",
      width: 100,
      transformFunction: FormatNumber,
      checked: true,
      order: 5,
    },
    {
      field: "buyPrice",
      headerName: "قیمت خرید",
      width: 100,
      transformFunction: FormatNumber,
      checked: true,
      order: 6,
    },
    {
      field: "position",
      headerName: "مکان",
      width: 100,
      checked: true,
      order: 7,
    },
    {
      field: "brandName",
      headerName: "برند",
      width: 100,
      checked: false,
      order: 8,
    },
    {
      field: "generated",
      headerName: "تولید شده",
      width: 100,
      checked: false,
      order: 9,
      transformFunction: (input: Boolean) => {
        if (input) {
          return "بله";
        }
        return "خیر";
      },
    },
    {
      field: "isService",
      headerName: "خدمات",
      width: 100,
      checked: false,
      order: 10,
      transformFunction: (input: Boolean) => {
        if (input) {
          return "بله";
        }
        return "خیر";
      },
    },
    {
      field: "createdAt",
      headerName: "زمان ایجاد",
      width: 100,
      order: 11,
      transformFunction: (input: Date) => {
        const formattedDate = format(new Date(input || ""), "yyyy/MM/dd");
        return formattedDate;
      },
    },
    {
      field: "actions",
      headerName: "عملیات",
      width: 100,
      checked: false,
      order: 11,
      renderCell: (row: productType) => <ActionMenu id={row?.id} />,
    },
  ];
  const productFieldMap = {
    name: { name: "نام" },
    category_name: { name: "دسته بندی" },
    buy_price: { name: "قیمت خرید" },
    sell_price: { name: "قیمت فروش" },
    count: { name: "تعداد" },
    position: { name: "مکان" },
    generated: { name: "تولیدشده" },
    is_service: { name: "خدمات", isBoolean: true },
    created_at: { name: "زمان اضافه شدن", isDate: true },
  };

  return (
    <div className="pt-12 px-4">
      <Collapsible>
        <Box className="grid place-items-center">
          <Typography
            sx={{ pb: "1rem", fontSize: "1.5rem", fontWeight: "600" }}
          >
            اضافه کردن کالا
          </Typography>
          <CreateProduct avvalDoreh={avvalDoreh} />
          {/* Prevent Load Edit product widthout Id */}
          {id && <EditProduct />}
          <Deleteproduct />
        </Box>
      </Collapsible>
      <Typography className="text-2xl font-bold text-center">کالاها</Typography>
      <SortFilterPaginationComponent
        fieldMap={productFieldMap}
        setQuery={setQuery}
        count={products?.totalCount ?? 0}
      />
      <SimpleDataGrid
        rows={products?.rows ?? []}
        columns={columns}
        isLoading={isFetching}
      />
    </div>
  );
};
