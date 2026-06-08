"use client";
import { useGetAccountsQuery, useGetBanksQuery } from "@/app/lib/api";
import { bankToCostSchema, bankToCostType } from "@/app/schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Autocomplete,
  Box,
  Button,
  CircularProgress,
  TextField,
} from "@mui/material";
import { Controller, useForm } from "react-hook-form";
import { useEffect, useMemo, useState } from "react";
import { FormatNumber } from "@/app/utils";
import { DatePicker } from "@mui/x-date-pickers";
import { useAppDispatch } from "@/app/lib/hooks";
import {
  setSnackbarMessage,
  setSnackbarOpen,
  setSnackbarSeverity,
} from "@/app/lib/features/snackbar";
import { translateErrors } from "@/app/lib/errorProcess";
import { skipToken } from "@reduxjs/toolkit/query";

export const BankToCost = () => {
  const defaultValues = useMemo<bankToCostType>(
    () => ({
      date: new Date(),
      total: "",
      bankId: "",
      description: "",
      accountId: "",
    }),
    [],
  );
  const {
    handleSubmit,
    control,
    watch,
    reset,
    formState: { errors },
  } = useForm<bankToCostType>({
    resolver: zodResolver(bankToCostSchema),
    values: defaultValues,
  });
  const dispatch = useAppDispatch();
  const [loading, setLoading] = useState(false);
  const { data: banks, isFetching: isBanksFetching } = useGetBanksQuery("");
  const { data: accounts, isFetching: isAccountFetching } = useGetAccountsQuery(
    "?filter=code&filter_operand==&filter_condition=61",
  );
  const parentId = accounts?.rows?.[0]?.id;
  const { data: costAccounts, isFetching: isCostAccountFetching } =
    useGetAccountsQuery(
      parentId
        ? `?filter=parent_id&filter_operand==&filter_condition=${parentId}`
        : skipToken,
    );

  useEffect(() => {
    console.log("errors", errors);
  }, [errors]);

  return (
    <Box className="p-4">
      {isBanksFetching || isAccountFetching || isCostAccountFetching ? (
        <Box className="w-screen h-[calc(50vh-10rem)] fixed top-40 grid grid-cols-1 place-items-center">
          <CircularProgress className="text-3xl" />
        </Box>
      ) : (
        <Box
          component="form"
          className="flex flex-col gap-2"
          onSubmit={handleSubmit((data) => {
            setLoading(true);
            fetch(
              `${process.env.NEXT_PUBLIC_BACKEND_URL}/financial_operations/bank_to_cost`,
              { method: "POST", body: JSON.stringify(data) },
            )
              .then((res) => {
                if (res.ok) {
                  setLoading(false);
                  dispatch(setSnackbarSeverity("success"));
                  dispatch(setSnackbarMessage("با موفقیت انجام شد"));
                  dispatch(setSnackbarOpen(true));
                  reset({
                    bankId: "",
                    description: "",
                    total: "",
                  });
                } else {
                  res?.text().then((res) => {
                    setLoading(false);
                    dispatch(setSnackbarSeverity("error"));
                    dispatch(setSnackbarMessage(translateErrors(null, res)));
                    dispatch(setSnackbarOpen(true));
                  });
                }
              })
              .catch((err) => {
                setLoading(false);
                dispatch(setSnackbarSeverity("error"));
                dispatch(setSnackbarMessage(err));
                dispatch(setSnackbarOpen(true));
              });
          })}
        >
          <Box className="flex flex-row gap-2 ">
            <Controller
              control={control}
              name="bankId"
              render={({ field }) => (
                <Autocomplete
                  fullWidth
                  size="small"
                  {...field}
                  options={banks?.rows ?? []}
                  getOptionLabel={(item) =>
                    `${item?.name} - ${item?.branch} -${item?.number}`
                  }
                  value={
                    (banks?.rows ?? [])?.find((i) => i.id == field?.value) ??
                    null
                  }
                  onChange={(_, value) => field.onChange(value?.id ?? null)}
                  renderInput={(params) => (
                    <TextField
                      label="بانک"
                      {...params}
                      helperText={errors?.bankId?.message}
                      error={!!errors?.bankId}
                    ></TextField>
                  )}
                />
              )}
            ></Controller>
            <Controller
              control={control}
              name="accountId"
              render={({ field }) => (
                <Autocomplete
                  fullWidth
                  size="small"
                  {...field}
                  options={costAccounts?.rows ?? []}
                  getOptionLabel={(item) => `${item?.name} - ${item?.code}`}
                  value={
                    (costAccounts?.rows ?? [])?.find(
                      (i) => i.id == field?.value,
                    ) ?? null
                  }
                  onChange={(_, value) => field.onChange(value?.id ?? null)}
                  renderInput={(params) => (
                    <TextField
                      label="سرفصل هزینه"
                      {...params}
                      helperText={errors?.accountId?.message}
                      error={!!errors?.accountId}
                    ></TextField>
                  )}
                />
              )}
            ></Controller>
            <Controller
              control={control}
              name="date"
              render={({ field }) => (
                <DatePicker
                  label="تاریخ"
                  {...field}
                  slotProps={{ textField: { size: "small" } }}
                  className="min-w-52"
                />
              )}
            ></Controller>
          </Box>
          <Box className="flex gap-2">
            <Controller
              control={control}
              name="total"
              render={({ field }) => (
                <TextField
                  size="small"
                  value={FormatNumber(field.value)}
                  onChange={(e) => {
                    const raw = e.target.value.replace(/,/g, "");
                    field.onChange(raw);
                  }}
                  label="مبلغ"
                  fullWidth
                  error={!!errors?.total}
                  helperText={errors?.total?.message}
                />
              )}
            ></Controller>
          </Box>
          <Controller
            control={control}
            name="description"
            render={({ field }) => (
              <TextField size="small" {...field} label="توضیحات"></TextField>
            )}
          ></Controller>
          <Button
            disabled={
              !watch("bankId") ||
              !watch("accountId") ||
              !watch("total") ||
              Number(watch("total")?.replaceAll(",", "")) == 0
            }
            loading={loading}
            type="submit"
            component="button"
            className="min-w-md max-w-xl mx-auto mt-2"
            variant="contained"
          >
            ثبت
          </Button>
        </Box>
      )}
    </Box>
  );
};
