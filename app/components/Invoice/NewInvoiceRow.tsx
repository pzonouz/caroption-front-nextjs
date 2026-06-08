import { InvoiceRow } from "./InvoiceRow";

export const NewInvoiceRow = ({
  invoiceType,
}: {
  invoiceType: "SELL" | "BUY";
}) => {
  return <InvoiceRow invoiceType={invoiceType} type="CREATE" />;
};
