"use client";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  invoiceProductsGroupSchema,
  invoiceProductsGroupType,
  productType,
} from "@/app/schemas";

import {
  Autocomplete,
  Box,
  Button,
  FormControlLabel,
  IconButton,
  NativeSelect,
  Switch,
  TextField,
} from "@mui/material";
import { useAppDispatch } from "@/app/lib/hooks";

import {
  useCreateInvoiceProductsGroupMutation,
  useEditInvoiceProductsGroupMutation,
  useGetProductsForAccountsQuery,
} from "@/app/lib/api";

const InvoiceProductsGroupForm = ({
  invoiceProductsGroup,
}: {
  invoiceProductsGroup?: invoiceProductsGroupType;
}) => {
  const {
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = useForm<invoiceProductsGroupType>({
    resolver: zodResolver(invoiceProductsGroupSchema),
    values: invoiceProductsGroup ?? {
      id: "",
      name: "",
      productIds: [],
    },
  });

  const dispatch = useAppDispatch();
  const [createInvoiceProductsGroup, { isLoading }] =
    useCreateInvoiceProductsGroupMutation();
  const [editInvoiceProductsGroup] = useEditInvoiceProductsGroupMutation();
  const { data: products, isLoading: isProductsLoading } =
    useGetProductsForAccountsQuery("");

  const invoiceProductsGroupHandler = (data: invoiceProductsGroupType) => {
    if (invoiceProductsGroup) {
      editInvoiceProductsGroup({ ...data, id: invoiceProductsGroup?.id });
    } else {
      createInvoiceProductsGroup(data);
    }
  };

  return (
    <Box
      className="flex flex-col gap-2 w-full"
      component="form"
      onSubmit={handleSubmit(invoiceProductsGroupHandler)}
    >
      <Box className="flex flex-row gap-2 w-full mt-20 p-4 items-start">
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
              className="w-lg"
            />
          )}
        ></Controller>
        <Controller
          name="productIds"
          control={control}
          render={({ field }) => (
            <Autocomplete
              multiple
              options={products?.rows ?? []}
              getOptionLabel={(item: productType) => item?.name ?? ""}
              value={(products?.rows ?? []).filter((item) =>
                field.value?.includes(item?.id ?? ""),
              )}
              onChange={(_, newValue) => {
                field.onChange(newValue.map((item) => item.id));
              }}
              renderInput={(params) => (
                <TextField {...params} className="min-w-lg" label="کالاها" />
              )}
              size="small"
            />
          )}
        ></Controller>
        <Button
          component="button"
          type="submit"
          variant="contained"
          className="w-lg"
        >
          ثبت
        </Button>
      </Box>
    </Box>
  );
};
export { InvoiceProductsGroupForm };
