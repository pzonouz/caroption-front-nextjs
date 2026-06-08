import { CloseWindowsButtonWithPopup } from "@/app/components/shared/CloseWindowsButton";
import { Box } from "@mui/material";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "تسویه فاکتور",
};
const page = async ({
  params,
}: {
  params: Promise<{
    voucher_number: string;
    invoice_number: string;
    invoice_id: string;
  }>;
}) => {
  const { voucher_number, invoice_number, invoice_id } = await params;
  return (
    <Box className="flex flex-col items-center justify-center h-lvh gap-2">
      <Box>
        <Box className="flex flex-row gap-1">
          <Box>شماره فاکتور:</Box>
          <Box>{invoice_number}</Box>
        </Box>
        <Box className="flex flex-row gap-1">
          <Box>شماره سند:</Box>
          <Box>{voucher_number}</Box>
        </Box>
      </Box>
      <CloseWindowsButtonWithPopup
        popupAddress={`${process.env.NEXT_PUBLIC_BASE_URL}nolayout/invoice-settlement/${invoice_id}`}
      />
    </Box>
  );
};
export default page;
