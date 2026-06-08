import { VoucherView } from "@/app/components/Voucher/VoucherView";
import { voucherType } from "@/app/schemas";
import { GetCookieHeaders } from "@/app/serverUtils";
import { Box } from "@mui/material";
import { format } from "date-fns-jalali";

const page = async ({
  params,
}: {
  params: Promise<{ voucher_id: string }>;
}) => {
  const cookieHeaders = await GetCookieHeaders();
  const { voucher_id } = await params;
  const voucherRes = await fetch(
    `${process.env.BACKEND_URL}/vouchers-for-view/${voucher_id}`,
    { headers: { Cookie: cookieHeaders } },
  );
  const voucher: voucherType = await voucherRes.json();
  return (
    <Box className="w-full p-2">
      <Box id="header">
        <Box className="flex flex-row gap-2 items-center">
          <Box>شماره سند:</Box>
          <Box>{format(voucher?.date ?? new Date(), "yyyy/MM/dd")}</Box>
        </Box>
      </Box>
      <VoucherView voucher={voucher} />
      <Box id="footer">{voucher.description}</Box>
    </Box>
  );
};
export default page;
