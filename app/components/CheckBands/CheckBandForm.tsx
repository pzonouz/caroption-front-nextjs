import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  bankType,
  checkBandSchema,
  checkBandType,
  checkSchema,
  checkType,
} from "@/app/schemas";
import {
  useCreateCheckBandMutation,
  useEditCheckBandMutation,
  useGetBanksQuery,
} from "@/app/lib/api";
import { translateErrors } from "@/app/lib/errorProcess";

import { Box, Button, MenuItem, TextField } from "@mui/material";
import { useAppDispatch } from "@/app/lib/hooks";
import { setModalId, setModalOpen } from "@/app/lib/features/modals";
import {
  setSnackbarMessage,
  setSnackbarOpen,
  setSnackbarSeverity,
} from "@/app/lib/features/snackbar";
import { useEffect } from "react";
import { PopupWindow } from "../Data/PopupWindow";

const CheckBandForm = ({ checkBand }: { checkBand?: checkBandType }) => {
  const {
    handleSubmit,
    control,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm<checkBandType>({
    resolver: zodResolver(checkBandSchema),
    values: checkBand,
    defaultValues: {
      name: "",
      serial: "",
      count: "",
      startNumber: "",
      endNumber: "",
      bankId: "",
    },
  });

  const dispatch = useAppDispatch();
  const [createCheckBand, { isLoading }] = useCreateCheckBandMutation();
  const { data: banks } = useGetBanksQuery(
    "?filter=type&filter_operand==&filter_condition=jari",
  );
  const [editCheckBand] = useEditCheckBandMutation();
  useEffect(() => {
    console.log(errors);
  }, [errors]);

  const checkBandHandler = (data: checkBandType) => {
    if (checkBand) {
      editCheckBand({ id: checkBand.id, ...data })
        .unwrap()
        .then(() => {
          dispatch(setSnackbarSeverity("success"));
          dispatch(setSnackbarMessage("با موفقیت انجام شد"));
          dispatch(setSnackbarOpen(true));
          dispatch(setModalOpen(false));
          dispatch(setModalId(""));
          reset({
            usedNumbers: [],
            startNumber: "",
            serial: "",
            endNumber: "",
            bankBranch: "",
            bankId: "",
            count: "",
            name: "",
            bankName: "",
          });
        })
        .catch((err) => {
          dispatch(setSnackbarSeverity("error"));
          dispatch(setSnackbarMessage(translateErrors(err) ?? ""));
          dispatch(setSnackbarOpen(true));
        });
    } else {
      createCheckBand(data)
        .unwrap()
        .then(() => {
          dispatch(setSnackbarSeverity("success"));
          dispatch(setSnackbarMessage("با موفقیت انجام شد"));
          dispatch(setSnackbarOpen(true));
          reset({
            bankName: "",
            name: "",
            count: "",
            bankBranch: "",
            bankId: "",
            endNumber: "",
            serial: "",
            startNumber: "",
            usedNumbers: [],
          });
        })
        .catch((err) => {
          dispatch(setSnackbarSeverity("error"));
          dispatch(setSnackbarMessage(translateErrors(err) ?? ""));
          dispatch(setSnackbarOpen(true));
        });
    }
  };

  return (
    <Box
      className="flex flex-col gap-2 w-full"
      component="form"
      onSubmit={handleSubmit(checkBandHandler)}
    >
      <Box className="grid grid-cols-1 xs:grid-cols-2 gap-2 w-full">
        <Box className="flex flex-row items-start gap-3  ">
          <Controller
            name="serial"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                label="سری دسته چک"
                size="small"
                fullWidth
                error={!!errors?.serial}
                helperText={errors?.serial?.message}
              />
            )}
          />
          <Box className="flex gap-2 min-w-md">
            <Controller
              name="bankId"
              control={control}
              render={({ field }) => (
                <TextField
                  select
                  {...field}
                  label="بانک"
                  fullWidth
                  size="small"
                  error={!!errors?.bankId}
                  helperText={errors?.bankId?.message}
                >
                  {(banks?.rows ?? [])?.map((bank: bankType) => (
                    <MenuItem key={bank?.id} value={bank?.id ?? ""}>
                      {bank?.name}
                    </MenuItem>
                  ))}
                </TextField>
              )}
            />
            <PopupWindow route="banks" tag="banks" title="بانکها" />
          </Box>
          <Controller
            name="count"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                onChange={(e) => {
                  const endNumber =
                    Number(watch("startNumber")) +
                    Number(e.currentTarget.value);
                  setValue("endNumber", endNumber.toString());
                  field.onChange(e.currentTarget.value);
                }}
                label="تعداد"
                size="small"
                fullWidth
                error={!!errors?.count}
                helperText={errors?.count?.message}
              />
            )}
          />
        </Box>
        <Box className="flex items-start gap-2">
          <Controller
            name="startNumber"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                onChange={(e) => {
                  const endNumber =
                    Number(watch("count")) + Number(e.currentTarget.value);
                  setValue("endNumber", endNumber.toString());
                  setValue("name", e.currentTarget.value);
                  field.onChange(e.currentTarget.value);
                }}
                className=""
                label="شماره آغاز"
                error={!!errors?.startNumber}
                helperText={errors?.startNumber?.message}
                size="small"
                fullWidth
              />
            )}
          />
          <Controller
            name="endNumber"
            control={control}
            render={({ field }) => (
              <TextField
                disabled
                className=""
                {...field}
                label="شماره پایانی"
                size="small"
                error={!!errors?.endNumber}
                helperText={errors?.endNumber?.message}
                fullWidth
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

export { CheckBandForm };
