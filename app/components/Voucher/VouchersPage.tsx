"use client";
import { SimpleDataGrid } from "@/app/components/Data/SimpleDataGrid";
import { CreateVoucher } from "@/app/components/Voucher/CreateVoucher";
import { DeleteVoucher } from "@/app/components/Voucher/DeleteVoucher";
import { EditVoucher } from "@/app/components/Voucher/EditVoucher";
import { ActionMenu } from "@/app/components/shared/ActionMenu";
import { Collapsible } from "@/app/components/Surface/Collapsible";
import { useGetVouchersQuery } from "@/app/lib/api";
import { useAppSelector } from "@/app/lib/hooks";
import { voucherType } from "@/app/schemas";
import { Box, Typography } from "@mui/material";
import { format } from "date-fns-jalali";
import { useState } from "react";
import { SortFilterPaginationComponent } from "../Data/SortFilterPaginationComponent";

export const VouchersPage = () => {
  const [query, setQuery] = useState("");
  const { data: vouchers, isFetching } = useGetVouchersQuery(query);

  const id = useAppSelector((state) => state?.modal?.id);

  const voucherFieldMap = {
    voucher_number: { name: "شماره سند", isNumber: true },
    date: { name: "تاریخ", isDate: true },
  };
  const columns: any[] = [
    {
      field: "voucherNumber",
      headerName: "شماره",
      width: 100,
      checked: true,
      order: 1,
    },
    {
      field: "date",
      headerName: "تاریخ",
      width: 200,
      checked: true,
      order: 2,
      renderCell: (row: voucherType) => {
        const formattedDate = format(new Date(row?.date || ""), "yyyy/MM/dd");
        return <Typography>{formattedDate}</Typography>;
      },
    },
    {
      field: "actions",
      headerName: "عملیات",
      width: 150,
      renderCell: (row: voucherType) => (
        <ActionMenu
          hasView={true}
          entity="vouchers"
          id={row?.id}
          restrict={row?.voucherNumber == "1"}
          restrictText="امکان حذف و اصلاح سند افتتاحیه وجود ندارد"
        />
      ),
    },
  ];
  return (
    <div className="pt-12 px-4">
      <Collapsible>
        <Box className="grid place-items-center">
          <Typography
            sx={{ pb: "1rem", fontSize: "1.5rem", fontWeight: "600" }}
          >
            ثبت سند حسابداری
          </Typography>
          <CreateVoucher />
          {/* Prevent Load Edit product widthout Id */}
          {id && <EditVoucher />}
          <DeleteVoucher />
        </Box>
      </Collapsible>
      <Typography className="text-2xl font-bold text-center">
        سند حسابداری
      </Typography>
      <SortFilterPaginationComponent<voucherType>
        setQuery={setQuery}
        count={vouchers?.totalCount ?? 0}
        fieldMap={voucherFieldMap}
      />
      <SimpleDataGrid
        rows={vouchers?.rows ?? []}
        columns={columns}
        isLoading={isFetching}
      />
    </div>
  );
};
