import { Box } from "@mui/material";
import { useAppSelector } from "@/app/lib/hooks";
import { ExistingInvoiceRow } from "./ExistingInvoiceRow";
import { NewInvoiceRow } from "./NewInvoiceRow";
export const InvoiceRows = ({ type }: { type: "SELL" | "BUY" }) => {
  const invoiceRows = useAppSelector(
    (state) => state?.invoice?.existingInvoiceRows,
  );
  const invoiceTotal = useAppSelector((state) => state?.invoice?.invoiceTotal);
  return (
    <Box>
      <Box>
        <Box className="flex flex-col gap-2">
          {invoiceRows?.map((item) => (
            <ExistingInvoiceRow
              invoiceType={type}
              key={`${item?.productId}-${item?.price}-${item?.count}`}
              row={item}
            />
          ))}
          <NewInvoiceRow invoiceType={type} />
        </Box>
        <Box className="flex justify-end gap-64">
          <Box className="flex flex-row gap-2">
            <Box>مجموع تعداد:</Box>
            <Box>
              {invoiceRows?.reduce((acc, current) => {
                acc += Number(current?.count?.replaceAll(",", ""));
                return acc;
              }, 0)}
            </Box>
          </Box>
          <Box className="flex flex-row gap-2">
            <Box>جمع کل با تخفیف:</Box>
            <Box>{invoiceTotal}</Box>
            <Box>تومان</Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};
