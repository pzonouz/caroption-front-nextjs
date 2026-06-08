"use client";
import { PersonActivitiesDetailType, personType } from "@/app/schemas";
import { FormatNumber } from "@/app/utils";
import { format } from "date-fns-jalali";
import { ReportTable } from "./ReportTable";
import { Box } from "@mui/material";

export const PersonActivitiesDetails = ({
  details,
  person,
}: {
  details: PersonActivitiesDetailType[];
  person: personType;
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
    مانده: { name: "balance", width: "7", transferFunction: FormatNumber },
    شاخص: {
      name: "balanceType",
      width: "4",
      transferFunction: (input: string) => {
        if (input == "debit") return "بدهکار";
        if (input == "credit") return "بستانکار";
      },
    },
  };
  return (
    <ReportTable
      topDescription={
        <Box className="flex flex-row items-center justify-between">
          <Box>{`${person?.name} ${person?.firstName} ${person?.phoneNumber}`}</Box>
          <Box className="flex flex-row gap-1">
            <Box>تاریخ گزارش:</Box>
            <Box>{format(Date.now(), "yyyy/MM/dd")}</Box>
          </Box>
        </Box>
      }
      tableMap={tableMap}
      data={details}
    />
  );
};
