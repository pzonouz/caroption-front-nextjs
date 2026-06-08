"use client";

import { SimpleDataGrid } from "@/app/components/Data/SimpleDataGrid";
import { ActionMenu } from "@/app/components/shared/ActionMenu";
import { SortFilterPaginationComponent } from "@/app/components/Data/SortFilterPaginationComponent";
import { Collapsible } from "@/app/components/Surface/Collapsible";
import { useAppSelector } from "@/app/lib/hooks";
import { Box, Typography } from "@mui/material";
import { useState } from "react";
import { invoiceProductsGroupType } from "@/app/schemas";
import { EditInvoiceProductsGroup } from "@/app/components/InvoiceProductsGroups/EditInvoiceProductsGroup";
import { DeleteInvoiceProductsGroup } from "@/app/components/InvoiceProductsGroups/DeleteInvoiceProductsGroup";
import { format } from "date-fns-jalali";
import { CreateInvoiceProductsGroup } from "./CreateInvoiceProductsGroups";
import { useGetInvoiceProductsGroupsQuery } from "@/app/lib/api";

export const InvoiceProductsGroupsPage = () => {
  const [query, setQuery] = useState<string>("");
  const { data: invoiceProductsGroups, isLoading } =
    useGetInvoiceProductsGroupsQuery(query);
  const id = useAppSelector((state) => state?.modal?.id);

  const columns: any[] = [
    {
      field: "name",
      headerName: "نام",
      width: 200,
      checked: true,
      order: 1,
    },
    {
      field: "created_at",
      headerName: "ایجاد شده",
      width: 200,
      order: 8,
      renderCell: (row: invoiceProductsGroupType) => {
        const formattedDate = format(
          new Date(row?.createdAt || ""),
          "yyyy/MM/dd",
        );
        return <Typography>{formattedDate}</Typography>;
      },
    },
    {
      field: "actions",
      headerName: "عملیات",
      width: 50,
      order: 9,
      renderCell: (row: invoiceProductsGroupType) => (
        <ActionMenu id={row?.id} />
      ),
    },
  ];

  const invoiceProductsGroupFieldMap = {
    name: { name: "نام " },
    created_at: { name: "تاریخ ایجاد", isDate: true },
  };

  return (
    <div className="pt-12 px-4">
      <Collapsible>
        <Box className="grid place-items-center">
          <Typography
            sx={{ pb: "1rem", fontSize: "1.5rem", fontWeight: "600" }}
          >
            اضافه کردن گروه کالا
          </Typography>
          <CreateInvoiceProductsGroup />
          {id && <EditInvoiceProductsGroup />}
          <DeleteInvoiceProductsGroup />
        </Box>
      </Collapsible>
      <SortFilterPaginationComponent<invoiceProductsGroupType>
        setQuery={setQuery}
        count={invoiceProductsGroups?.totalCount ?? 0}
        fieldMap={invoiceProductsGroupFieldMap}
      />
      <SimpleDataGrid
        rows={invoiceProductsGroups?.rows ?? []}
        columns={columns}
        isLoading={isLoading}
      />
    </div>
  );
};
