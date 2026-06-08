"use client";
import {
  Autocomplete,
  Box,
  Button,
  CircularProgress,
  TextField,
} from "@mui/material";
import { DatePicker } from "@mui/x-date-pickers";
import { useState } from "react";

export const ActivitiesDetailsPage = <T,>({
  data,
  loading,
  keyColumns,
  routePath,
}: {
  data: T[];
  loading: boolean;
  keyColumns: string[];
  routePath: string;
}) => {
  const today = new Date();
  const [state, setState] = useState<T | null>(null);
  const [fromDate, setFromDate] = useState<Date>(today);
  const [toDate, setToDate] = useState<Date>(today);
  return (
    <Box>
      {loading ? (
        <Box className="w-full h-[calc(100vh-20rem)] flex items-center justify-center">
          <CircularProgress />
        </Box>
      ) : (
        <Box className="mt-26 flex flex-row gap-2 px-4">
          <Autocomplete
            fullWidth
            size="small"
            value={state}
            onChange={(_e, newValue) => setState(newValue)}
            options={data ?? []}
            getOptionLabel={(item: T) => {
              let label = "";
              keyColumns?.map((key) => {
                label += item?.[key] + " ";
                return label;
              });
              return label;
            }}
            renderInput={(params) => <TextField {...params}></TextField>}
          />
          <Box className="flex flex-row gap-2" id="dates">
            <DatePicker
              value={fromDate}
              onChange={(newValue) => setFromDate(newValue ?? new Date())}
              slotProps={{ textField: { size: "small" } }}
            />
            <DatePicker
              value={toDate}
              onChange={(newValue) => setToDate(newValue ?? new Date())}
              slotProps={{ textField: { size: "small" } }}
            />
          </Box>
          <Button
            disabled={!state}
            className="min-w-xs"
            variant="contained"
            onClick={() => {
              const width = 1000;
              const height = 600;
              const left = window.screen.width / 2 - width / 2;
              const top = window.screen.height / 2 - height / 2;

              window.open(
                `${process.env.NEXT_PUBLIC_BASE_URL}nolayout/reports/${routePath}-activities-details/${state?.id ?? state?.value}/${fromDate?.toISOString()?.split("T")[0]}/${toDate?.toISOString()?.split("T")[0]}`,
                "گزارش معین",
                `width=${width},height=${height},top=${top},left=${left},resizable=yes,scrollbars=yes`,
              );
            }}
          >
            ثبت
          </Button>
        </Box>
      )}
    </Box>
  );
};
