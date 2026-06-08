"use client";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { voucherItemType, voucherSchema, voucherType } from "@/app/schemas";
import {
  useCreateVoucherMutation,
  useEditVoucherMutation,
} from "@/app/lib/api";
import { translateErrors } from "@/app/lib/errorProcess";

import { Box, Button, TextField } from "@mui/material";
import { useAppDispatch, useAppSelector } from "@/app/lib/hooks";
import { setModalId, setModalOpen } from "@/app/lib/features/modals";
import { useSnackbarOpen } from "@/app/lib/CustomHooks/useSnackbarOpen";
import { useEffect, useMemo, useState } from "react";
import Typography from "@mui/material/Typography";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { setVoucherRows } from "@/app/lib/features/vouchers";
import { VoucherRows } from "./VoucherRows";
import { NormalizeForBack } from "@/app/utils";

const VoucherForm = ({
  voucher,
  avvalDoreh,
}: {
  voucher?: voucherType;
  avvalDoreh?: false;
}) => {
  const defaultVoucher = useMemo<voucherType>(() => {
    return {
      name: "",
      voucherNumber: "",
      description: "",
      date: new Date(),
      items: [],
      isInvoice: false,
    };
  }, []);
  const existingVoucherRows = useAppSelector(
    (state) => state?.voucher?.existingVoucherRows,
  );
  const [notEqual, setNotEqual] = useState<boolean>(false);
  const [empty, setEmpty] = useState(true);
  useEffect(() => {
    let debitSum = 0;
    let creditSum = 0;
    if (existingVoucherRows.length > 0) setEmpty(false);
    existingVoucherRows?.map((row) => {
      const debit = Number(row?.debit?.replaceAll(",", ""));
      const credit = Number(row?.credit?.replaceAll(",", ""));
      if (debit > 0) {
        debitSum += debit;
      }
      if (credit > 0) {
        creditSum += credit;
      }
    });
    if (debitSum != creditSum) {
      setNotEqual(true);
    } else {
      setNotEqual(false);
    }
  }, [existingVoucherRows]);
  const {
    handleSubmit,
    reset,
    control,
    setValue,
    formState: { errors },
  } = useForm<voucherType>({
    resolver: zodResolver(voucherSchema),
    defaultValues: defaultVoucher,
    values: voucher,
  });
  const dispatch = useAppDispatch();
  const dispatchSetVoucherRows = (input: voucherItemType[]) =>
    dispatch(setVoucherRows(input));

  useEffect(() => {
    setValue("voucherNumber", voucher?.voucherNumber || "");
    setValue("description", voucher?.description || "");
    setValue("items", voucher?.items || []);
    voucher?.items && dispatchSetVoucherRows(voucher?.items);
    setValue("date", voucher?.date ? new Date(voucher.date) : new Date());
  }, [voucher]);
  useEffect(() => console.log(errors), [errors]);

  const snackbarOpen = useSnackbarOpen();
  const [createVoucher, { isLoading }] = useCreateVoucherMutation();
  const [editVoucher] = useEditVoucherMutation();
  const items = useAppSelector((state) => state.voucher.existingVoucherRows);
  useEffect(() => {
    setValue("items", items);
  }, [items]);

  const isRowEditing = useAppSelector(
    (state) => state?.voucher?.isVoucherEditing,
  );
  const voucherHandler = (data: voucherType) => {
    data.items = data?.items?.map((i) => NormalizeForBack(i));
    data = NormalizeForBack(data, []);
    if (voucher) {
      editVoucher({ id: voucher?.id, ...data })
        .unwrap()
        .then(() => {
          snackbarOpen({ status: "success" });
          dispatch(setModalOpen(false));
          dispatch(setVoucherRows([]));
          dispatch(setModalId(""));
        })
        .catch((err) => {
          snackbarOpen({ status: "error", message: translateErrors(err) });
        });
    } else {
      createVoucher({
        ...data,
        items: data?.items?.map((item) => ({
          accountId: item?.accountId,
          personId: item?.personId,
          debit: item?.debit,
          credit: item?.credit,
          description: item?.description,
        })),
      })
        .unwrap()
        .then(() => {
          snackbarOpen({ status: "success" });
          reset({
            description: "",
            voucherNumber: "",
            items: [],
          });
          dispatchSetVoucherRows([]);
        })
        .catch((err) => {
          snackbarOpen({ status: "error", message: translateErrors(err) });
        });
    }
  };

  return (
    <Box
      className="flex flex-col gap-2 w-full"
      component="form"
      onSubmit={handleSubmit(voucherHandler)}
    >
      <Controller
        name="date"
        control={control}
        render={({ field }) => (
          <DatePicker
            className="max-w-44 px-2"
            label="تاریخ"
            value={field.value}
            onChange={(newValue) => field.onChange(newValue)}
            slotProps={{ textField: { size: "small" } }}
          />
        )}
      />
      <Box className="w-full">
        <VoucherRows />
      </Box>
      <Controller
        name="description"
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            label="توضیحات"
            error={!!errors?.description}
            size="small"
            helperText={errors?.description?.message}
            className="w-full px-2"
          />
        )}
      ></Controller>
      {errors.items && (
        <Typography color="error">حداقل دو ردیف وارد نمایید</Typography>
      )}
      <Button
        disabled={isRowEditing || notEqual || empty}
        loading={isLoading}
        component="button"
        type="submit"
        variant="contained"
        className="min-w-sm max-w-lg mx-auto"
      >
        ثبت
      </Button>
    </Box>
  );
};
export { VoucherForm };
