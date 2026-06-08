"use client";
import { voucherType } from "@/app/schemas";
import { Box } from "@mui/material";
import { VoucherView } from "../Voucher/VoucherView";
import { format } from "date-fns-jalali";

export const DailyActivitiesDetails = ({
  details,
  date,
}: {
  details: voucherType[];
  date: string;
}) => {
  return (
    <Box className="p-2">
      <Box className="flex gap-2 p-2">
        <Box>دفتر روزنامه:</Box>
        <Box>{format(date.split("T")[0], "yyyy/MM/dd")}</Box>
      </Box>
      {details?.length ? (
        <Box className="w-full p-2">
          {details?.map((voucher) => (
            <Box key={voucher.id} className="py-4">
              <Box className="flex flex-row gap-2 items-center">
                <Box>تاریخ سند: </Box>
                <Box>{format(voucher?.date ?? new Date(), "yyyy/MM/dd")}</Box>
              </Box>
              <VoucherView voucher={voucher} />
            </Box>
          ))}
        </Box>
      ) : (
        <Box className="p-2">موردی یافت نشد</Box>
      )}
    </Box>
  );
};
