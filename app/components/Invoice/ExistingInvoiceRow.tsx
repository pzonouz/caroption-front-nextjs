import { invoiceItemType } from "@/app/schemas";
import { InvoiceRow } from "./InvoiceRow";
import { Box, IconButton } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import { useAppDispatch } from "@/app/lib/hooks";
import { deleteInvoiceRow } from "@/app/lib/features/invoices";

export const ExistingInvoiceRow = ({
  row,
  invoiceType,
}: {
  row: invoiceItemType;
  invoiceType: "SELL" | "BUY";
}) => {
  const dispatch = useAppDispatch();
  const deleteRowL = (id: string) => {
    dispatch(deleteInvoiceRow(id));
  };
  return (
    <Box className="flex gap-2">
      <InvoiceRow invoiceType={invoiceType} row={row} type="EDIT" />
      <IconButton
        color="error"
        onClick={() => {
          deleteRowL(row?.productId || "");
        }}
      >
        <DeleteIcon />
      </IconButton>
    </Box>
  );
};
