import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { bankSchema, bankType } from "@/app/schemas";
import { useCreateBankMutation, useEditBankMutation } from "@/app/lib/api";
import { translateErrors } from "@/app/lib/errorProcess";

import {
  Autocomplete,
  Box,
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  NativeSelect,
  Select,
  TextField,
  Typography,
} from "@mui/material";
import { useAppDispatch } from "@/app/lib/hooks";
import { setModalId, setModalOpen } from "@/app/lib/features/modals";
import {
  setSnackbarMessage,
  setSnackbarOpen,
  setSnackbarSeverity,
} from "@/app/lib/features/snackbar";
import { Banks, FormatNumber } from "@/app/utils";
import { useEffect } from "react";

const BankForm = ({ bank }: { bank?: bankType }) => {
  const {
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm<bankType>({
    resolver: zodResolver(bankSchema),
    values: bank ?? {
      name: "",
      branch: "",
      number: "",
      firstBalance: "",
      shaba: "",
      type: "gharz",
    },
  });

  const dispatch = useAppDispatch();
  const [createBank, { isLoading }] = useCreateBankMutation();
  const [editBank] = useEditBankMutation();
  useEffect(() => {
    console.log(errors);
  }, [errors]);

  const bankHandler = (data: bankType) => {
    if (bank) {
      editBank({ id: bank.id, ...data })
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
      createBank(data)
        .unwrap()
        .then(() => {
          dispatch(setSnackbarSeverity("success"));
          dispatch(setSnackbarMessage("با موفقیت انجام شد"));
          dispatch(setSnackbarOpen(true));
          reset({
            name: "",
            firstBalance: "",
            branch: "",
            number: "",
            shaba: "",
            type: "gharz",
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
      onSubmit={handleSubmit(bankHandler)}
    >
      <Box className="grid grid-cols-1 xs:grid-cols-2 gap-2 w-full">
        <Box className="flex flex-col md:flex-row w-full gap-2">
          <Controller
            name="name"
            control={control}
            render={({ field }) => (
              <Autocomplete
                size="small"
                options={Banks}
                getOptionLabel={(item) => item ?? ""}
                value={field?.value}
                onChange={(_, value) => field.onChange(value ?? null)}
                renderInput={(params) => (
                  <TextField
                    className="w-full md:min-w-xl"
                    {...params}
                    label="بانک"
                  />
                )}
              />
            )}
          />
          <Controller
            name="branch"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                label="نام شعبه"
                error={!!errors?.branch}
                helperText={errors?.branch?.message}
                size="small"
                className="w-full"
              />
            )}
          />
        </Box>
        <Box className="flex items-center justify-between gap-2">
          <Controller
            name="number"
            control={control}
            render={({ field }) => (
              <TextField
                className="md:min-w-xl"
                {...field}
                label="شماره حساب"
                error={!!errors?.number}
                helperText={errors?.number?.message}
                size="small"
              />
            )}
          />
          <FormControl fullWidth>
            <InputLabel id="account-type-label">نوع حساب</InputLabel>

            <Controller
              name="type"
              control={control}
              render={({ field }) => (
                <Select
                  {...field}
                  labelId="account-type-label"
                  label="نوع حساب"
                  size="small"
                >
                  <MenuItem value="jari">جاری</MenuItem>
                  <MenuItem value="gharz">قرض الحسنه</MenuItem>
                </Select>
              )}
            />
          </FormControl>
        </Box>
        <Controller
          name="shaba"
          control={control}
          render={({ field }) => (
            <TextField
              className=""
              {...field}
              error={!!errors?.shaba}
              helperText={errors?.shaba?.message}
              label="شماره شبا"
              size="small"
            />
          )}
        />
        <Controller
          name="firstBalance"
          control={control}
          render={({ field }) => (
            <TextField
              className=""
              {...field}
              onChange={(e) => {
                const value = FormatNumber(e.target.value);
                field.onChange(value);
              }}
              label="مانده حساب اول دوره"
              size="small"
            />
          )}
        />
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

export { BankForm };
