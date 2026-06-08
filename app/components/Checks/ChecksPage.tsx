"use client";

import { CreateCheck } from "@/app/components/Checks/CreateCheck";
import { useGetChecksQuery } from "@/app/lib/api";
import { useAppSelector } from "@/app/lib/hooks";
import { Box, Typography } from "@mui/material";
import { Collapsible } from "@/app/components/Surface/Collapsible";
import { EditCheck } from "@/app/components/Checks/EditCheck";
import { DeleteCheck } from "@/app/components/Checks/DeleteCheck";
import { ActionMenu } from "@/app/components/shared/ActionMenu";
import { SimpleDataGrid } from "@/app/components/Data/SimpleDataGrid";
import { checkType } from "@/app/schemas";
import { SortFilterPaginationComponent } from "@/app/components/Data/SortFilterPaginationComponent";
import { useState } from "react";
import { format } from "date-fns-jalali/format";

export const ChecksPage = () => {
  const [query, setQuery] = useState<string>("");
  const { data: checks, isLoading } = useGetChecksQuery(query);
  const id = useAppSelector((state) => state?.modal?.id);

  const columns: any[] = [
    {
      field: "bankName",
      headerName: "نام بانک",
      width: 100,
      checked: true,
      order: 1,
    },
    {
      field: "dueDate",
      headerName: "تاریخ سررسید",
      width: 200,
      checked: true,
      order: 2,
      renderCell: (row: checkType) => {
        const formattedDate = format(
          new Date(row?.dueDate || ""),
          "yyyy/MM/dd",
        );
        return <Typography>{formattedDate}</Typography>;
      },
    },
    {
      field: "type",
      headerName: "دریافتی/پرداختی",
      width: 200,
      order: 3,
      renderCell: (row: checkType) => {
        const formattedType = row?.type == "Payable" ? "پرداختی" : "دریافتی";
        return <Typography>{formattedType}</Typography>;
      },
    },
    {
      field: "personName",
      headerName: "نام طرف حساب",
      width: 200,
      checked: true,
      order: 4,
    },
    {
      field: "amount",
      headerName: "مبلغ",
      width: 200,
      checked: true,
      order: 5,
    },
    {
      field: "checkNumber",
      headerName: "شماره چک",
      width: 200,
      checked: true,
      order: 6,
    },
    {
      field: "actions",
      headerName: "عملیات",
      width: 100,
      order: 7,
      renderCell: (row: checkType) => <ActionMenu id={row?.id} />,
    },
  ];
  const checkFieldMap = {
    bank_name: { name: "نام بانک" },
    due_date: { name: "تاریخ سررسید", isDate: true },
    person_name: { name: "به نام" },
    amount: { name: "مبلغ", isNumber: true },
  };

  return (
    <div className="pt-12 px-4">
      <Collapsible>
        <Box className="grid place-items-center">
          <Typography
            sx={{ pb: "1rem", fontSize: "1.5rem", fontWeight: "600" }}
          >
            اضافه کردن چک
          </Typography>
          <CreateCheck />
          {/* Prevent Load Edit check widthout Id */}
          {id && <EditCheck />}
          <DeleteCheck />
        </Box>
      </Collapsible>
      <Typography className="text-2xl font-bold text-center">چکها</Typography>
      <SortFilterPaginationComponent<checkType>
        count={checks?.totalCount ?? 0}
        setQuery={setQuery}
        fieldMap={checkFieldMap}
      />
      <SimpleDataGrid
        columns={columns}
        rows={checks?.rows ?? []}
        isLoading={isLoading}
      />
    </div>
  );
};
