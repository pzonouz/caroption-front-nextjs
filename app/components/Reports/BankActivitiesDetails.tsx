"use client";
import { BankActivitiesDetailType, bankType } from "@/app/schemas";
import { FormatNumber } from "@/app/utils";
import { format } from "date-fns-jalali";
import { ReportTable } from "./ReportTable";
import { Box } from "@mui/material";

export const BankActivitiesDetails = ({
  details,
  bank,
}: {
  details: BankActivitiesDetailType[];
  bank: bankType;
}) => {
  const tableMap = {
    "شماره سند": {
      name: "voucherNumber",
      width: "5",
      key: true,
    },
    "تاریخ سند": {
      name: "voucherDate",
      width: "6",
      transferFunction: (input: Date) => format(input, "yyyy/MM/dd"),
    },
    توضیحات: {
      name: "description",
      width: "20",
    },
    بدهکاری: { name: "debit", width: "7", transferFunction: FormatNumber },
    بستانکاری: { name: "credit", width: "7", transferFunction: FormatNumber },
    مانده: { name: "netBalance", width: "7", transferFunction: FormatNumber },
  };
  return (
    <ReportTable
      topDescription={
        <Box>
          <Box className="text-center text-xl font-extrabold pt-4">
            معین بانک
          </Box>
          <Box className="flex flex-row items-center justify-between">
            <Box>{`${bank?.name} ${bank?.branch} ${bank.number}`}</Box>
            <Box className="flex flex-row gap-1">
              <Box>تاریخ گزارش:</Box>
              <Box>{format(Date.now(), "yyyy/MM/dd")}</Box>
            </Box>
          </Box>
        </Box>
      }
      tableMap={tableMap}
      data={details}
    />
  );
};
