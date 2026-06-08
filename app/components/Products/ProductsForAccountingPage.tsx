"use client";

import { SimpleDataGrid } from "@/app/components/Data/SimpleDataGrid";
import { SortFilterPaginationComponent } from "@/app/components/Data/SortFilterPaginationComponent";
import { CreateProduct } from "@/app/components/Products/CreateProduct";
import { Deleteproduct } from "@/app/components/Products/DeleteProduct";
import { EditProduct } from "@/app/components/Products/EditProduct";
import { ActionMenu } from "@/app/components/shared/ActionMenu";
import { Collapsible } from "@/app/components/Surface/Collapsible";
import { useGetProductsForAccountsQuery } from "@/app/lib/api";
import { useAppSelector } from "@/app/lib/hooks";
import { productType } from "@/app/schemas";
import { FormatNumber } from "@/app/utils";
import { Box, Typography } from "@mui/material";
import { format } from "date-fns-jalali/format";
import { useState } from "react";

export const ProductsForAccountingPage = ({
  avvalDoreh = false,
}: {
  avvalDoreh: boolean;
}) => {
  const [query, setQuery] = useState<string>("");
  const { data: products, isFetching } = useGetProductsForAccountsQuery(query);
  const id = useAppSelector((state) => state?.modal?.id);

  const columns: any[] = [
    {
      field: "index",
      headerName: "ردیف",
      width: 50,
      checked: true,
      order: 1,
      renderCell: (row: productType, rowIndex: number) => rowIndex + 1,
    },
    {
      field: "name",
      headerName: "نام کالا",
      width: 370,
      checked: true,
      order: 2,
    },
    {
      field: "categoryName",
      headerName: "دسته بندی",
      width: 170,
      order: 3,
    },
    {
      field: "count",
      headerName: "تعداد اول دوره",
      width: 150,
      transformFunction: FormatNumber,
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
      order: 8,
    },
    {
      field: "code",
      headerName: "کد",
      width: 100,
      order: 9,
    },
    {
      field: "isService",
      headerName: "خدمات",
      width: 100,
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
      order: 12,
      renderCell: (row: productType) => <ActionMenu id={row?.id} />,
    },
  ];
  const productFieldMap = {
    name: { name: "نام" },
    category_name: { name: "دسته بندی" },
    sell_price: { name: "قیمت فروش", isNumber: true },
    buy_price: { name: "قیمت خرید", isNumber: true },
    count: { name: "تعداد اول دوره", isNumber: true },
    position: { name: "مکان" },
    code: { name: "کد" },
    is_service: { name: "خدمات", isBoolean: true },
    created_at: { name: "زمان ایجاد", isDate: true },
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
          {id && <EditProduct avvalDoreh={avvalDoreh} />}
          <Deleteproduct />
        </Box>
      </Collapsible>
      <Typography className="text-2xl font-bold text-center">
        حسابداری - کالاها
      </Typography>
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
