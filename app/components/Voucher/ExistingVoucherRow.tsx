import { voucherItemType } from "@/app/schemas";
import { Box, IconButton } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import { useAppDispatch } from "@/app/lib/hooks";
import { deleteVoucherRow } from "@/app/lib/features/vouchers";
import { VoucherRow } from "./VoucherRow";

export const ExistingVoucherRow = ({ row }: { row: voucherItemType }) => {
  const dispatch = useAppDispatch();
  const deleteRowL = (id: string) => {
    dispatch(deleteVoucherRow(id));
  };
  return (
    <Box className="flex gap-2 w-full">
      <VoucherRow row={row} type="EDIT" />
      <IconButton
        color="error"
        onClick={() => {
          deleteRowL(row?.accountId || "");
        }}
      >
        <DeleteIcon />
      </IconButton>
    </Box>
  );
};
