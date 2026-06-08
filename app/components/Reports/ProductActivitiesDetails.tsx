"use client";
import { ProductActivitiesDetailType, productType } from "@/app/schemas";
import { FormatNumber } from "@/app/utils";
import { Box } from "@mui/material";
import { format } from "date-fns-jalali";
import { ReportTable } from "./ReportTable";

export const ProductActivitiesDetails = ({
  details,
  product,
}: {
  details: ProductActivitiesDetailType[];
  product: productType;
}) => {
  const tableMap = {
    "ش سند": {
      name: "voucherNumber",
      width: "4",
      key: true,
    },
    "تاریخ سند": {
      name: "voucherDate",
      width: "6",
      transferFunction: (input: Date) => format(input, "yyyy/MM/dd"),
    },
    توضیحات: {
      name: "description",
      width: "10",
    },
    "ت ورودی": {
      name: "inCount",
      width: "5",
      transferFunction: FormatNumber,
    },
    "ق ورودی": {
      name: "inPrice",
      width: "7",
      transferFunction: FormatNumber,
    },
    "ت خروجی": {
      name: "outCount",
      width: "5",
      transferFunction: FormatNumber,
    },
    "ق خروجی": {
      name: "outPrice",
      width: "7",
      transferFunction: FormatNumber,
    },
    تعداد: { name: "count", width: "3", transferFunction: FormatNumber },
  };

  return (
    <ReportTable
      data={details}
      topDescription={<Box></Box>}
      tableMap={tableMap}
    />
  );
};
