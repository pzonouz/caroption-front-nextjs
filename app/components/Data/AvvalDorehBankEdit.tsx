import { api, useGetBanksQuery } from "@/app/lib/api";
import {
  setSnackbarMessage,
  setSnackbarOpen,
  setSnackbarSeverity,
} from "@/app/lib/features/snackbar";
import { useAppDispatch } from "@/app/lib/hooks";
import { bankType, personType } from "@/app/schemas";
import {
  FormatNumber,
  getDebitCreditOfPerson,
  SnackbarOpen,
} from "@/app/utils";
import {
  Autocomplete,
  Box,
  Button,
  CircularProgress,
  NativeSelect,
  TextField,
} from "@mui/material";
import { useEffect, useState } from "react";

export const AvvalDorehBankEdit = () => {
  const { data: banks, isFetching } = useGetBanksQuery("");
  const [bank, setBank] = useState<bankType | null>(null);
  const [firstBalance, setFirstBalance] = useState<string>("");
  useEffect(() => {
    setFirstBalance(FormatNumber(bank?.firstBalance ?? "0"));
  }, [bank]);
  const dispatch = useAppDispatch();
  return (
    <Box>
      {isFetching ? (
        <CircularProgress className="fixed top-1/2 left-1/2" />
      ) : (
        <Box className="flex gap-2 w-full mt-4 p-4">
          <Autocomplete
            className="flex-1"
            value={bank}
            onChange={(_e, newValue) => setBank(newValue)}
            size="small"
            renderInput={(params) => {
              return <TextField {...params}></TextField>;
            }}
            options={banks?.rows ?? []}
            getOptionLabel={(item) => item?.name}
          ></Autocomplete>
          <TextField
            value={firstBalance}
            onChange={(e) => {
              setFirstBalance(FormatNumber(e?.currentTarget?.value) ?? "0");
            }}
            className="min-w-sm"
            size="small"
            label="بدهکاری اول دوره"
          ></TextField>
          <Button
            variant="contained"
            className="min-w-sm"
            onClick={() => {
              fetch(
                `${process.env.NEXT_PUBLIC_BACKEND_URL}/avval_doreh_edit/bank/${bank?.id}`,
                {
                  method: "POST",
                  body: JSON.stringify({ ...bank, firstBalance: firstBalance }),
                },
              )
                .then((res) => {
                  if (res.ok) {
                    dispatch(setSnackbarMessage("با موفقیت انجام شد"));
                    dispatch(setSnackbarSeverity("success"));
                    dispatch(setSnackbarOpen(true));
                    dispatch(api.util.invalidateTags(["vouchers"]));
                    dispatch(api.util.invalidateTags(["banks"]));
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
