import { api, useGetPersonsQuery } from "@/app/lib/api";
import {
  setSnackbarMessage,
  setSnackbarOpen,
  setSnackbarSeverity,
} from "@/app/lib/features/snackbar";
import { useAppDispatch } from "@/app/lib/hooks";
import { personType } from "@/app/schemas";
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

export type debitCreditType = "Debit" | "Credit";
export const AvvalDorehPersonEdit = () => {
  const { data: persons, isFetching } = useGetPersonsQuery("");
  const [person, setPerson] = useState<personType | null>(null);
  const [debit, setDebit] = useState<string>("0");
  const [credit, setCredit] = useState<string>("0");
  const [status, setStatus] = useState<debitCreditType>("Debit");
  const [loading, setLoading] = useState<boolean>(false);
  useEffect(() => {
    setDebit(person?.debit ?? "0");
    setCredit(person?.credit ?? "0");
    if (person) {
      setStatus(getDebitCreditOfPerson(person));
    }
  }, [person]);
  const dispatch = useAppDispatch();
  const getPersonBalanceData = () => {
    if (status == "Debit") {
      return { credit: "0", debit: debit };
    }
    if (status == "Credit") {
      return { debit: "0", credit: credit };
    }
  };
  return (
    <Box>
      {isFetching ? (
        <CircularProgress className="fixed top-1/2 left-1/2" />
      ) : (
        <Box className="flex gap-2 w-full mt-4 p-4">
          <Autocomplete
            className="flex-1"
            value={person}
            onChange={(_e, newValue) => setPerson(newValue)}
            size="small"
            renderInput={(params) => {
              return <TextField {...params}></TextField>;
            }}
            options={persons?.rows ?? []}
            getOptionLabel={(item) => item?.name}
          ></Autocomplete>
          <NativeSelect
            className="min-w-xs"
            value={status}
            onChange={(e) =>
              setStatus(e.currentTarget.value as debitCreditType)
            }
          >
            <option value={"Credit"}>بستانکاری</option>
            <option value={"Debit"}>بدهکاری</option>
          </NativeSelect>
          {status == "Debit" && (
            <TextField
              value={debit}
              onChange={(e) => {
                setDebit(FormatNumber(e?.currentTarget?.value) ?? "0");
              }}
              className="min-w-xs"
              size="small"
              label="بدهکاری"
            ></TextField>
          )}
          {status == "Credit" && (
            <TextField
              value={credit}
              onChange={(e) => {
                setCredit(FormatNumber(e?.currentTarget?.value) ?? "0");
              }}
              className="min-w-xs"
              size="small"
              label="بستانکاری"
            ></TextField>
          )}
          <Button
            variant="contained"
            loading={loading}
            className="min-w-24"
            disabled={!debit || !credit || !person}
            onClick={() => {
              setLoading(true);
              fetch(
                `${process.env.NEXT_PUBLIC_BACKEND_URL}/avval_doreh_edit/person/${person?.id}`,
                {
                  method: "POST",
                  body: JSON.stringify(getPersonBalanceData()),
                },
              )
                .then((res) => {
                  if (res.ok) {
                    dispatch(setSnackbarMessage("با موفقیت انجام شد"));
                    dispatch(setSnackbarSeverity("success"));
                    dispatch(setSnackbarOpen(true));
                    setLoading(false);
                    dispatch(api.util.invalidateTags(["vouchers"]));
                    dispatch(api.util.invalidateTags(["persons"]));
                  } else {
                    res?.text().then((res) => {
                      dispatch(setSnackbarMessage(res));
                      dispatch(setSnackbarSeverity("error"));
                      dispatch(setSnackbarOpen(true));
                      setLoading(false);
                    });
                  }
                })
                .catch((err) => {
                  setLoading(false);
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
