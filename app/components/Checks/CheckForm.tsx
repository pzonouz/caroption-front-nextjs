import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { checkBandType, checkSchema, checkType } from "@/app/schemas";
import {
  useCreateCheckMutation,
  useEditCheckMutation,
  useGetCheckBandsQuery,
  useGetPersonsQuery,
} from "@/app/lib/api";
import { translateErrors } from "@/app/lib/errorProcess";

import { Autocomplete, Box, Button, MenuItem, TextField } from "@mui/material";
import { useAppDispatch } from "@/app/lib/hooks";
import { setModalId, setModalOpen } from "@/app/lib/features/modals";
import {
  setSnackbarMessage,
  setSnackbarOpen,
  setSnackbarSeverity,
} from "@/app/lib/features/snackbar";
import {
  Banks,
  FormatNumber,
  NormalizeForBack,
  Range,
  SubtractArrays,
} from "@/app/utils";
import { useEffect, useMemo } from "react";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { PopupWindow } from "../Data/PopupWindow";

const CheckForm = ({ check }: { check?: checkType }) => {
  const defaultCheck = useMemo(
    () => ({
      personId: "",
      checkNumber: "",
      dueDate: new Date(),
      bankName: "",
      checkBandId: "",
      amount: "",
      description: "",
      sayyad: "",
      status: "Registered",
      type: "Payable",
    }),
    [],
  );
  const {
    handleSubmit,
    watch,
    control,
    setValue,
    reset,
    formState: { errors },
  } = useForm<checkType>({
    resolver: zodResolver(checkSchema),
    defaultValues: defaultCheck,
    values: check,
  });

  const dispatch = useAppDispatch();
  const { data: persons } = useGetPersonsQuery("");
  const [createcheck, { isLoading }] = useCreateCheckMutation();
  const [editcheck] = useEditCheckMutation();
  const { data: checkBands } = useGetCheckBandsQuery("");
  useEffect(() => {
    console.log(errors);
  }, [errors]);

  useEffect(() => {
    setValue("dueDate", check?.dueDate ? new Date(check?.dueDate) : new Date());
  }, [check]);
  const checkHandler = (data: checkType) => {
    data = NormalizeForBack(data);
    if (check) {
      editcheck({ id: check.id, ...data })
        .unwrap()
        .then(() => {
          dispatch(setSnackbarSeverity("success"));
          dispatch(setSnackbarMessage("با موفقیت انجام شد"));
          dispatch(setSnackbarOpen(true));
          dispatch(setModalOpen(false));
          dispatch(setModalId(""));
        })
        .catch((err) => {
          dispatch(setSnackbarSeverity("error"));
          dispatch(setSnackbarMessage(translateErrors(err) ?? ""));
          dispatch(setSnackbarOpen(true));
        });
    } else {
      createcheck(data)
        .unwrap()
        .then(() => {
          dispatch(setSnackbarSeverity("success"));
          dispatch(setSnackbarMessage("با موفقیت انجام شد"));
          dispatch(setSnackbarOpen(true));
          reset({
            type: "Payable",
            name: "",
            description: "",
            amount: "",
            bankName: "",
            checkBandId: "",
            checkNumber: "",
            dueDate: new Date(),
            personId: "",
            status: "",
            sayyad: "",
          });
        })
        .catch((err) => {
          dispatch(setSnackbarSeverity("error"));
          dispatch(setSnackbarMessage(translateErrors(err) ?? ""));
          dispatch(setSnackbarOpen(true));
        });
    }
  };
  const GenerateCheckNumbers = (
    checkBand: checkBandType | undefined,
  ): string[] => {
    const startNumber = checkBand?.startNumber;
    const endNumber = checkBand?.endNumber;
    const allNumbers = Range(Number(startNumber), Number(endNumber));
    const unusedNumbers = SubtractArrays(
      allNumbers,
      checkBand?.usedNumbers || [],
    );
    return unusedNumbers;
  };
  const checkBandId = watch("checkBandId");
  useEffect(() => {
    const checkBand = (checkBands?.rows ?? [])?.find(
      (cb) => cb?.id == checkBandId,
    );
    if (checkBand == undefined) return;
    setValue("bankName", checkBand?.bankName ?? "");
    setValue("name", `${checkBand?.bankName}-${checkBand.bankBranch}`);
  }, [checkBandId]);

  useEffect(() => {
    const name = `${watch("bankName")}-${watch("type")}-${watch("amount")}`;
    setValue("name", name);
  }, [watch("bankName"), watch("type"), watch("amount")]);
  return (
    <Box
      className="flex flex-col gap-2 w-full"
      component="form"
      onSubmit={handleSubmit(checkHandler)}
    >
      <Box className="grid grid-cols-1 xs:grid-cols-2 gap-2 w-full">
        <Box className="flex flex-col md:flex-row w-full gap-2 justify-between">
          <Controller
            name="type"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                select
                label="نوع چک"
                size="small"
                fullWidth
              >
                <MenuItem className="w-full text-center" value="Receivable">
                  دریافتی
                </MenuItem>
                <MenuItem className="w-full text-center" value="Payable">
                  پرداختی
                </MenuItem>
              </TextField>
            )}
          />
          <Controller
            name="personId"
            control={control}
            render={({ field }) => (
              <Autocomplete
                size="small"
                options={persons?.rows ?? []}
                getOptionLabel={(item) => `${item?.name} ${item?.firstName}`}
                value={
                  (persons?.rows ?? [])?.find((p) => p.id === field.value) ||
                  null
                }
                onChange={(_, value) => field.onChange(value?.id ?? null)}
                isOptionEqualToValue={(option, value) => option.id === value.id}
                fullWidth
                renderInput={(params) => (
                  <TextField {...params} label="طرف حساب" />
                )}
              />
            )}
          />
          <PopupWindow title="افراد" route="persons" tag="persons" />
        </Box>
        {watch("type") == "Payable" && (
          <Box className="flex flex-row gap-2 w-full">
            <TextField
              fullWidth
              select
              className=""
              label="دسته چک"
              size="small"
              value={checkBandId}
              onChange={(e) => setValue("checkBandId", e.target.value)}
            >
              {(checkBands?.rows ?? [])?.map((cb) => (
                <MenuItem value={cb?.id ?? ""}>
                  {`${cb?.bankName}-${cb?.bankBranch}`}
                </MenuItem>
              ))}
            </TextField>
            <PopupWindow
              title="دسته چکها"
              route="check-bands"
              tag="checkBands"
            />
          </Box>
        )}
        <Box className="flex flex-col md:flex-row w-full gap-2 justify-between">
          {watch("type") != "Payable" && (
            <Controller
              name="checkNumber"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  className=""
                  label="شماره چک"
                  error={!!errors?.checkNumber}
                  helperText={errors?.checkNumber?.message}
                  size="small"
                  fullWidth
                />
              )}
            />
          )}
          {watch("type") == "Payable" && (
            <Controller
              name="checkNumber"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  select
                  className=""
                  label="شماره چک"
                  size="small"
                  fullWidth
                >
                  {(
                    GenerateCheckNumbers(
                      checkBands?.rows?.find((cb) => cb.id == checkBandId),
                    ) ?? []
                  )?.map((n: string) => (
                    <MenuItem key={n} value={n}>
                      {n}
                    </MenuItem>
                  ))}
                </TextField>
              )}
            />
          )}
          <Controller
            name="sayyad"
            control={control}
            render={({ field }) => (
              <TextField
                className=""
                {...field}
                label="شماره صیادی"
                size="small"
                fullWidth
                error={!!errors?.sayyad}
                helperText={errors?.sayyad?.message}
              />
            )}
          />
        </Box>
        <Box className="flex gap-2">
          <Controller
            name="dueDate"
            control={control}
            render={({ field }) => (
              <DatePicker
                className="w-full"
                label="تاریخ سررسید"
                value={field.value}
                onChange={(newValue) => field.onChange(newValue)}
                slotProps={{ textField: { size: "small" } }}
              />
            )}
          />
          <Controller
            name="bankName"
            control={control}
            render={({ field }) => (
              <Autocomplete
                disabled={watch("type") == "Payable"}
                fullWidth
                size="small"
                options={Banks}
                getOptionLabel={(item) => item ?? ""}
                value={field?.value}
                onChange={(_, value) => field.onChange(value ?? null)}
                renderInput={(params) => (
                  <TextField className="w-full" {...params} label="بانک" />
                )}
              />
            )}
          />
        </Box>
        <Box className="flex gap-2">
          <Controller
            name="amount"
            control={control}
            render={({ field }) => (
              <TextField
                fullWidth
                className=""
                {...field}
                onChange={(e) =>
                  field.onChange(FormatNumber(e.currentTarget.value))
                }
                label="مبلغ"
                size="small"
              />
            )}
          />
          <Controller
            name="description"
            control={control}
            render={({ field }) => (
              <TextField
                fullWidth
                className=""
                {...field}
                label="توضیحات"
                size="small"
              />
            )}
          />
        </Box>
        <Button
          loading={isLoading}
          type="submit"
          variant="contained"
          className="w-full"
        >
          ثبت
        </Button>
      </Box>
    </Box>
  );
};

export { CheckForm };
