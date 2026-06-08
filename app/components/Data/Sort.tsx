import {
  Box,
  MenuItem,
  NativeSelect,
  TextField,
  Typography,
} from "@mui/material";
import React from "react";
import { SortDirection } from "@/app/schemas";

export const Sort = <T extends { name: string }>({
  fieldsMap,
  sort,
  setSort,
}: {
  fieldsMap: T;
  sort: { field: keyof T; direction: SortDirection } | undefined;
  setSort: React.Dispatch<
    React.SetStateAction<{ field: keyof T; direction: SortDirection }>
  >;
}) => {
  return (
    <Box className="items-center">
      <Typography className="">مرتب سازی بر اساس:</Typography>
      <Box className="flex flex-row items-center px-2 gap-2">
        <TextField
          size="small"
          variant="standard"
          select
          value={sort?.field}
          onChange={(e) => {
            setSort({
              field: e.target.value as keyof T,
              direction: sort?.direction ?? "ASC",
            });
          }}
        >
          {Object.entries(fieldsMap)
            ?.filter(([_key, value]) => {
              return !value?.isBoolean;
            })
            ?.map(([key, value]) => (
              <MenuItem key={key} value={key}>
                {value.name}
              </MenuItem>
            ))}
        </TextField>
        <TextField
          select
          size="small"
          variant="standard"
          value={sort?.direction}
          onChange={(e) => {
            setSort({
              field: sort?.field ?? "name",
              direction: (e.target?.value ?? "ASC") as SortDirection,
            });
          }}
        >
          <MenuItem value={"ASC"}>صعودی</MenuItem>
          <MenuItem value={"DESC"}>نزولی</MenuItem>
        </TextField>
      </Box>
    </Box>
  );
};
