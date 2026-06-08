"use client";

import { useGetCheckBandsQuery } from "@/app/lib/api";
import { useAppSelector } from "@/app/lib/hooks";
import { Box, Typography } from "@mui/material";
import { Collapsible } from "@/app/components/Surface/Collapsible";
import { ActionMenu } from "@/app/components/shared/ActionMenu";
import { SimpleDataGrid } from "@/app/components/Data/SimpleDataGrid";
import { checkBandType } from "@/app/schemas";
import { SortFilterPaginationComponent } from "@/app/components/Data/SortFilterPaginationComponent";
import { useState } from "react";
import { CreateCheckBand } from "./CreateCheckBand";
import { DeleteCheckBand } from "./DeleteCheckBand";
import { EditCheckBand } from "./EditCheckBand";

export const CheckBandsPage = () => {
  const [query, setQuery] = useState<string>("");
  const { data: checkBands, isLoading } = useGetCheckBandsQuery(query);
  const id = useAppSelector((state) => state?.modal?.id);

  const columns: any[] = [
    {
      field: "bankName",
      headerName: "نام بانک",
      width: 200,
      checked: true,
      order: 1,
    },
    {
      field: "bankBranch",
      headerName: "شعبه",
      width: 200,
      order: 2,
    },
    {
      field: "count",
      headerName: "تعداد",
      width: 200,
      checked: true,
      order: 3,
    },
    {
      field: "actions",
      headerName: "عملیات",
      width: 100,
      order: 4,
      renderCell: (row: checkBandType) => <ActionMenu id={row?.id} />,
    },
  ];
  const checkFieldMap = {
    bank_name: { name: "نام بانک" },
    due_date: { name: "تاریخ سررسید" },
    person: { name: "به نام" },
    amount: { name: "مبلغ" },
  };

  return (
    <div className="pt-12 px-4">
      <Collapsible>
        <Box className="grid place-items-center">
          <Typography
            sx={{ pb: "1rem", fontSize: "1.5rem", fontWeight: "600" }}
          >
            اضافه کردن دسته چک
          </Typography>
          <CreateCheckBand />
          {/* Prevent Load Edit check widthout Id */}
          {id && <EditCheckBand />}
          <DeleteCheckBand />
        </Box>
      </Collapsible>
      <Typography className="text-2xl font-bold text-center">
        دسته چکها
      </Typography>
      <SortFilterPaginationComponent<checkBandType>
        count={checkBands?.totalCount ?? 0}
        setQuery={setQuery}
        fieldMap={checkFieldMap}
      />
      <SimpleDataGrid
        columns={columns}
        rows={checkBands?.rows ?? []}
        isLoading={isLoading}
      />
    </div>
  );
};
