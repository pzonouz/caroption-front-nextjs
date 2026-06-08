import {
  api,
  useGetAccountsQuery,
  useGetBanksQuery,
  useGetVouchersQuery,
} from "@/app/lib/api";
import {
  setSnackbarMessage,
  setSnackbarOpen,
  setSnackbarSeverity,
} from "@/app/lib/features/snackbar";
import { useAppDispatch } from "@/app/lib/hooks";
import { voucherItemType } from "@/app/schemas";
import { FormatNumber, SnackbarOpen } from "@/app/utils";
import {
  Autocomplete,
  Box,
  Button,
  CircularProgress,
  TextField,
} from "@mui/material";
import { skipToken } from "@reduxjs/toolkit/query";
import { useEffect, useState } from "react";

export const AvvalDorehCashEdit = () => {
  const { data: accounts, isFetching: accountsIsFetching } =
    useGetAccountsQuery(
      "?filter=code&filter_operand==&filter_condition=110101",
    );
  const { data: vouchers, isFetching: vouchersIsFetching } =
    useGetVouchersQuery(
      accounts
        ? "?filter=voucher_number&filter_operand==&filter_condition=1"
        : skipToken,
    );
  const [cash, setCash] = useState<{ name: string; value: string } | null>(
    null,
  );
  const [firstBalance, setFirstBalance] = useState<string>("");
  useEffect(() => {
    setFirstBalance(
      FormatNumber(
        vouchers?.rows?.items?.find((i: voucherItemType) => i?.accountId)
          ?.debit ?? "0",
      ),
    );
  }, [vouchers]);
  const dispatch = useAppDispatch();
  return (
    <Box>
      {vouchersIsFetching || accountsIsFetching ? (
        <CircularProgress className="fixed top-1/2 left-1/2" />
      ) : (
        <Box className="flex gap-2 w-full mt-4 p-4">
          <Autocomplete
            className="flex-1"
            value={cash}
            onChange={(_e, newValue) => setCash(newValue)}
            size="small"
            renderInput={(params) => {
              return <TextField {...params}></TextField>;
            }}
            options={[{ name: "صندوق اصلی", value: "110101" }]}
            getOptionLabel={(item) => item?.name}
          ></Autocomplete>
          <TextField
            value={firstBalance}
            onChange={(e) => {
              setFirstBalance(FormatNumber(e?.currentTarget?.value) ?? "0");
            }}
            className="min-w-sm"
            size="small"
            label="مبلغ"
          ></TextField>
          <Button
            variant="contained"
            className="min-w-sm"
            onClick={() => {
              fetch(
                `${process.env.NEXT_PUBLIC_BACKEND_URL}/avval_doreh_edit/cash`,
                {
                  method: "POST",
                  body: JSON.stringify({
                    firstBalance: firstBalance,
                    accountCode: cash?.value,
                  }),
                },
              )
                .then((res) => {
                  if (res.ok) {
                    dispatch(setSnackbarMessage("با موفقیت انجام شد"));
                    dispatch(setSnackbarSeverity("success"));
                    dispatch(setSnackbarOpen(true));
                    dispatch(api.util.invalidateTags(["vouchers"]));
                  } else {
                    res?.text().then((res) => {
                      dispatch(setSnackbarMessage(res));
                      dispatch(setSnackbarSeverity("error"));
                      dispatch(setSnackbarOpen(true));
                    });
                  }
                })
                .catch((err) => {
                  SnackbarOpen({
                    status: "error",
                    message: err?.message,
                  });
                });
            }}
          >
            ثبت
          </Button>
        </Box>
      )}
    </Box>
  );
};
