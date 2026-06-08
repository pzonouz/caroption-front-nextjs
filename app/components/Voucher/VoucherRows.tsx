import { Box } from "@mui/material";
import { useAppSelector } from "@/app/lib/hooks";
import { ExistingVoucherRow } from "./ExistingVoucherRow";
import { NewVoucherRow } from "./NewVoucherRow";
export const VoucherRows = () => {
  const voucherRows = useAppSelector(
    (state) => state?.voucher?.existingVoucherRows,
  );
  return (
    <Box className="flex flex-col gap-2 w-full">
      {voucherRows?.map((item) => (
        <ExistingVoucherRow
          key={`${item?.accountId}-${item?.debit}-${item?.credit}`}
          row={item}
        />
      ))}
      <NewVoucherRow />
    </Box>
  );
};
