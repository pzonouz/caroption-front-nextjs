"use client";
import { Box, Button } from "@mui/material";
import { DatePicker } from "@mui/x-date-pickers";
import { useState } from "react";

export const DailesActivitiesDetailsPage = () => {
  const [date, setDate] = useState<Date>(new Date());
  return (
    <Box>
      <Box className="mt-26 flex flex-row gap-2 px-4">
        <DatePicker
          onChange={(newValue) => setDate(newValue ?? new Date())}
          value={date}
          slotProps={{ textField: { size: "small" } }}
        />
        <Button
          size="small"
          className="min-w-xs"
          variant="contained"
          onClick={() => {
            const width = 1000;
            const height = 600;
            const left = window.screen.width / 2 - width / 2;
            const top = window.screen.height / 2 - height / 2;

            window.open(
              `${process.env.NEXT_PUBLIC_BASE_URL}nolayout/reports/daily-activities-details/${date.toISOString()}`,
              "گزارش معین",
              `width=${width},height=${height},top=${top},left=${left},resizable=yes,scrollbars=yes`,
            );
          }}
        >
          ثبت
        </Button>
      </Box>
    </Box>
  );
};
