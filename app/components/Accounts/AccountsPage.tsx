"use client";

import { SimpleDataGrid } from "@/app/components/Data/SimpleDataGrid";
import { ActionMenu } from "@/app/components/shared/ActionMenu";
import { Collapsible } from "@/app/components/Surface/Collapsible";
import { useAppSelector } from "@/app/lib/hooks";
import { Box, Typography } from "@mui/material";
import { useState } from "react";
import { accountType } from "@/app/schemas";
import { CreateAccount } from "@/app/components/Accounts/CreateAccount";
import { DeleteAccount } from "@/app/components/Accounts/DeleteAccount";
import { EditAccount } from "@/app/components/Accounts/EditAccount";
import { useGetAccountsQuery } from "@/app/lib/api";
import { SortFilterPaginationComponent } from "../Data/SortFilterPaginationComponent";

export const AccountsPage = () => {
  const [query, setQuery] = useState<string>("");
  const { data: accounts, isLoading } = useGetAccountsQuery(query);
  const id = useAppSelector((state) => state?.modal?.id);

  const columns: any[] = [
    {
      field: "name",
      headerName: "نام سرفصل",
      width: 200,
      checked: true,
      order: 1,
    },
    {
      field: "code",
      headerName: "کد",
      width: 200,
      checked: true,
      order: 2,
    },
    {
      field: "actions",
      headerName: "عملیات",
      width: 50,
      order: 4,
      renderCell: (row: accountType) => <ActionMenu id={row?.id} />,
    },
  ];

  const accountFieldMap = {
    name: { name: "نام" },
    code: { name: "کد" },
  };

  return (
    <div className="pt-12 px-4">
      <Collapsible>
        <Box className="grid place-items-center">
          <Typography
            sx={{ pb: "1rem", fontSize: "1.5rem", fontWeight: "600" }}
          >
            اضافه کردن سرفصل
          </Typography>
          <CreateAccount />
          {id && <EditAccount />}
          <DeleteAccount />
        </Box>
      </Collapsible>
      <Typography className="text-2xl font-bold text-center">
        سرفصل ها
      </Typography>
      <SortFilterPaginationComponent<accountType>
        setQuery={setQuery}
        count={accounts?.totalCount ?? 0}
        fieldMap={accountFieldMap}
      />
      <SimpleDataGrid
        rows={accounts?.rows ?? []}
        columns={columns}
        isLoading={isLoading}
      />
    </div>
  );
};
