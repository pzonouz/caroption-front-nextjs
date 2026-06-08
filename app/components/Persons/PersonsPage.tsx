"use client";

import { SimpleDataGrid } from "@/app/components/Data/SimpleDataGrid";
import { ActionMenu } from "@/app/components/shared/ActionMenu";
import { SortFilterPaginationComponent } from "@/app/components/Data/SortFilterPaginationComponent";
import { Collapsible } from "@/app/components/Surface/Collapsible";
import { useGetPersonsQuery } from "@/app/lib/api";
import { useAppSelector } from "@/app/lib/hooks";
import { Box, Typography } from "@mui/material";
import { useState } from "react";
import { personType } from "@/app/schemas";
import { CreatePerson } from "@/app/components/Persons/CreatePerson";
import { EditPerson } from "@/app/components/Persons/EditPerson";
import { DeletePerson } from "@/app/components/Persons/DeletePerson";
import { format } from "date-fns-jalali";

export const PersonsPage = () => {
  const [query, setQuery] = useState<string>("");
  const { data: persons, isLoading } = useGetPersonsQuery(query);
  const id = useAppSelector((state) => state?.modal?.id);

  const columns: any[] = [
    {
      field: "name",
      headerName: "نام خانوادگی",
      width: 200,
      checked: true,
      order: 1,
    },
    {
      field: "firstName",
      headerName: "نام",
      width: 200,
      checked: true,
      order: 2,
    },
    {
      field: "phoneNumber",
      headerName: "شماره تلفن",
      width: 200,
      checked: true,
      order: 3,
    },
    {
      field: "debit",
      headerName: "بدهکار",
      width: 150,
      checked: true,
      order: 5,
    },
    {
      field: "credit",
      headerName: "بستانکار",
      width: 150,
      checked: true,
      order: 6,
    },
    {
      field: "address",
      headerName: "آدرس",
      width: 200,
      order: 7,
    },
    {
      field: "created_at",
      headerName: "ایجاد شده",
      width: 200,
      order: 8,
      renderCell: (row: personType) => {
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
      renderCell: (row: personType) => <ActionMenu id={row?.id} />,
    },
  ];

  const personFieldMap = {
    name: { name: "نام خانوادگی" },
    first_name: { name: "نام" },
    address: { name: "آدرس" },
    phone_number: { name: "شماره تلفن" },
    debit: { name: "بدهکاری", isNumber: true },
    credit: { name: "بستانکاری", isNumber: true },
    created_at: { name: "تاریخ ایجاد", isDate: true },
  };

  return (
    <div className="pt-12 px-4">
      <Collapsible>
        <Box className="grid place-items-center">
          <Typography
            sx={{ pb: "1rem", fontSize: "1.5rem", fontWeight: "600" }}
          >
            اضافه کردن شخص
          </Typography>
          <CreatePerson />
          {id && <EditPerson />}
          <DeletePerson />
        </Box>
      </Collapsible>
      <SortFilterPaginationComponent<personType>
        setQuery={setQuery}
        count={persons?.totalCount ?? 0}
        fieldMap={personFieldMap}
      />
      <SimpleDataGrid
        rows={persons?.rows ?? []}
        columns={columns}
        isLoading={isLoading}
      />
    </div>
  );
};
