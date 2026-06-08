"use client";

import { CreateBank } from "@/app/components/Banks/CreateBank";
import { useGetBanksQuery } from "@/app/lib/api";
import { useAppSelector } from "@/app/lib/hooks";
import { Box, Typography } from "@mui/material";
import { Collapsible } from "@/app/components/Surface/Collapsible";
import { EditBank } from "@/app/components/Banks/EditBank";
import { DeleteBank } from "@/app/components/Banks/DeleteBank";
import { ActionMenu } from "@/app/components/shared/ActionMenu";
import { SimpleDataGrid } from "@/app/components/Data/SimpleDataGrid";
import { bankType } from "@/app/schemas";
import { SortFilterPaginationComponent } from "@/app/components/Data/SortFilterPaginationComponent";
import { useState } from "react";

export const BanksPage = () => {
  const [query, setQuery] = useState<string>("");
  const { data: banks, isLoading } = useGetBanksQuery(query);
  const id = useAppSelector((state) => state?.modal?.id);

  const columns: any[] = [
    {
      field: "name",
      headerName: "نام بانک",
      width: 200,
      checked: true,
      order: 1,
    },
    {
      field: "number",
      headerName: "شماره حساب",
      width: 200,
      order: 2,
    },
    {
      field: "branch",
      headerName: "نام شعبه",
      width: 200,
      order: 3,
    },
    {
      field: "type",
      headerName: "نوع حساب",
      width: 100,
      order: 4,
      renderCell: (row: bankType) => {
        if (row?.type == "jari") return <Box>جاری</Box>;
        if (row?.type == "gharz") return <Box>قرض الحسنه</Box>;
      },
    },
    {
      field: "firstBalance",
      headerName: "مانده حساب اول دوره",
      width: 200,
      checked: true,
      order: 5,
    },
    {
      field: "actions",
      headerName: "عملیات",
      width: 100,
      order: 6,
      renderCell: (row: bankType) => <ActionMenu id={row?.id} />,
    },
  ];
  const bankFieldMap = {
    name: { name: "نام" },
  };

  return (
    <div className="pt-12 px-4">
      <Collapsible>
        <Box className="grid place-items-center">
          <Typography
            sx={{ pb: "1rem", fontSize: "1.5rem", fontWeight: "600" }}
          >
            اضافه کردن بانک
          </Typography>
          <CreateBank />
          {/* Prevent Load Edit bank widthout Id */}
          {id && <EditBank />}
          <DeleteBank />
        </Box>
      </Collapsible>
      <Typography className="text-2xl font-bold text-center">بانکها</Typography>
      <SortFilterPaginationComponent<bankType>
        count={banks?.totalCount ?? 0}
        setQuery={setQuery}
        fieldMap={bankFieldMap}
      />
      <SimpleDataGrid
        columns={columns}
        rows={banks?.rows ?? []}
        isLoading={isLoading}
      />
    </div>
  );
};
