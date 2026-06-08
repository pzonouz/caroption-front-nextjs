import { BuyInvoiceSettelment } from "@/app/components/Invoice/BuyInvoiceSettlement";
import { SellInvoiceSettlement } from "@/app/components/Invoice/SellInvoiceSettlement";
import { invoicesType } from "@/app/schemas";
import { GetCookieHeaders } from "@/app/serverUtils";
import { Box } from "@mui/material";

const page = async ({
  params,
}: {
  params: Promise<{ invoice_id: string }>;
}) => {
  const cookieHeaders = await GetCookieHeaders();
  const { invoice_id } = await params;
  const invoicesRes = await fetch(`${process.env.BACKEND_URL}/invoices`, {
    headers: { Cookie: cookieHeaders },
  });
  const invoices: invoicesType = await invoicesRes?.json();
  const invoice = invoices?.rows?.find((i) => i.id == invoice_id);
  return (
    <Box>
      {invoice?.type == "SELL" && <SellInvoiceSettlement invoice={invoice} />}
      {invoice?.type == "BUY" && <BuyInvoiceSettelment invoice={invoice} />}
    </Box>
  );
};
export default page;
