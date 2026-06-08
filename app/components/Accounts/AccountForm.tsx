import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { accountSchema, accountType } from "@/app/schemas";
import {
  useCreateAccountMutation,
  useEditAccountMutation,
  useGetAccountsQuery,
} from "@/app/lib/api";
import { translateErrors } from "@/app/lib/errorProcess";

import { Autocomplete, Box, Button, TextField } from "@mui/material";
import { useAppDispatch } from "@/app/lib/hooks";
import { setModalId, setModalOpen } from "@/app/lib/features/modals";
import { useSnackbarOpen } from "@/app/lib/CustomHooks/useSnackbarOpen";
import { NormalizeForBack } from "@/app/utils";

const AccountForm = ({ account }: { account?: accountType }) => {
  const {
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = useForm<accountType>({
    resolver: zodResolver(accountSchema),
    values: account ?? {
      name: "",
      parentId: "",
      code: "",
    },
  });

  const dispatch = useAppDispatch();
  const snackbarOpen = useSnackbarOpen();
  const [createAccount, { isLoading }] = useCreateAccountMutation();
  const [editAccount] = useEditAccountMutation();
  const { data: parentAccounts } = useGetAccountsQuery("");
  const accountHandler = (data: accountType) => {
    data = NormalizeForBack(data);
    if (account) {
      editAccount({ id: account?.id, ...data })
        .unwrap()
        .then(() => {
          snackbarOpen({ status: "success" });
          dispatch(setModalOpen(false));
          dispatch(setModalId(""));
        })
        .catch((err) => {
          snackbarOpen({ status: "error", message: translateErrors(err) });
        });
    } else {
      createAccount(data)
        .unwrap()
        .then(() => {
          snackbarOpen({ status: "success" });
          reset({ name: "", code: "", parentId: null });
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
      onSubmit={handleSubmit(accountHandler)}
    >
      <Box className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2 w-full">
        <Controller
          name="name"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              label="نام"
              error={!!errors?.name}
              size="small"
              helperText={errors?.name?.message}
              className="w-full"
            />
          )}
        ></Controller>
        <Controller
          name="code"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              label="کد"
              error={!!errors?.code}
              size="small"
              helperText={errors?.code?.message}
              className="w-full"
            />
          )}
        ></Controller>
        <Controller
          name="parentId"
          control={control}
          render={({ field }) => (
            <Autocomplete
              size="small"
              options={parentAccounts?.rows ?? []}
              getOptionLabel={(item) => item?.name ?? ""}
              value={
                parentAccounts?.rows?.find((c) => c.id === field.value) ?? null
              }
              onChange={(_, value) => field.onChange(value?.id ?? null)}
              renderInput={(params) => <TextField {...params} label="والد" />}
              sx={{ width: "100%" }}
            />
          )}
        />
      </Box>
      <Button
        loading={isLoading}
        component="button"
        type="submit"
        variant="contained"
        className="w-full "
      >
        ثبت
      </Button>
    </Box>
  );
};
export { AccountForm };
