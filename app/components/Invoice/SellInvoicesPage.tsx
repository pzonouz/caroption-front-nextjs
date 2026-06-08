"use client";
import { SimpleDataGrid } from "@/app/components/Data/SimpleDataGrid";
import { CreateInvoice } from "@/app/components/Invoice/CreateInvoice";
import { DeleteInvoice } from "@/app/components/Invoice/DeleteInvoice";
import { EditInvoice } from "@/app/components/Invoice/EditInvoice";
import { ActionMenu } from "@/app/components/shared/ActionMenu";
import { Collapsible } from "@/app/components/Surface/Collapsible";
import { useGetInvoicesQuery } from "@/app/lib/api";
import { useAppSelector } from "@/app/lib/hooks";
import { invoiceType } from "@/app/schemas";
import { FormatNumber } from "@/app/utils";
import { Box, Typography } from "@mui/material";
import { format } from "date-fns-jalali/format";
import { SortFilterPaginationComponent } from "../Data/SortFilterPaginationComponent";
import { useState } from "react";

export const SellInvoicesPage = () => {
  const baseFilter = "filter=type&filter_operand==&filter_condition=SELL";

  const [query, setQuery] = useState("");
  const { data: invoices, isFetching } = useGetInvoicesQuery(
    `?${baseFilter}${query ? `&${query?.startsWith("?") ? query.slice(1) : query}` : ""}`,
  );

  const id = useAppSelector((state) => state?.modal?.id);

  const num = (v: any) => {
    const n = Number(String(v ?? 0).replaceAll(",", ""));
    return isNaN(n) ? 0 : n;
  };
  const columns: any[] = [
    {
      field: "number",
      headerName: "شماره",
      width: 100,
      checked: true,
      order: 1,
    },
    {
      field: "voucherNumber",
      headerName: "شماره سند",
      width: 100,
      checked: true,
      order: 2,
    },
    {
      field: "date",
      headerName: "تاریخ",
      width: 200,
      checked: true,
      order: 3,
      renderCell: (row: invoiceType) => {
        const formattedDate = format(new Date(row?.date || ""), "yyyy/MM/dd");
        return <Typography>{formattedDate}</Typography>;
      },
    },
    {
      field: "personName",
      headerName: "نام طرف حساب",
      width: 300,
      checked: true,
      order: 4,
    },
    {
      field: "total",
      headerName: "کل",
      width: 200,
      checked: true,
      order: 5,
      renderCell: (row: invoiceType) => {
        const total = (row?.items || []).reduce((acc, current) => {
          const newAcc =
            acc +
            (num(current?.count) * num(current?.price) -
              num(current?.discount));

          return newAcc;
        }, 0);
        return <Typography>{FormatNumber(total?.toString())}</Typography>;
      },
    },
    {
      field: "actions",
      headerName: "عملیات",
      width: 150,
      order: 6,
      renderCell: (row: invoiceType) => (
        <ActionMenu hasView={true} entity="invoices" id={row?.id} />
      ),
    },
  ];
  const invoiceFieldMap = {
    number: { name: "شماره", isNumber: true },
    date: { name: "تاریخ", isDate: true },
    total: { name: "مبلغ", isNumber: true },
    created_at: { name: "تاریخ ایجاد", isDate: true },
  };
  return (
    <div className="pt-12 px-4">
      <Collapsible>
        <Box className="grid place-items-center">
          <Typography
            sx={{ pb: "1rem", fontSize: "1.5rem", fontWeight: "600" }}
          >
            اضافه کردن فاکتور فروش
          </Typography>
          <CreateInvoice type="SELL" />
          {/* Prevent Load Edit product widthout Id */}
          {id && <EditInvoice />}
          <DeleteInvoice />
        </Box>
      </Collapsible>
      <Typography className="text-2xl font-bold text-center">
        فاکتورهای فروش
      </Typography>
      <SortFilterPaginationComponent<invoiceType>
        setQuery={setQuery}
        count={invoices?.totalCount ?? 0}
        fieldMap={invoiceFieldMap}
      />
      <SimpleDataGrid
        rows={invoices?.rows ?? []}
        columns={columns}
        isLoading={isFetching}
      />
    </div>
  );
};
