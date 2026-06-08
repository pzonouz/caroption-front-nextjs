// @ts-nocheck

"use client";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { invoiceItemType, invoiceSchema, invoiceType } from "@/app/schemas";
import {
  api,
  useCreateInvoiceMutation,
  useEditInvoiceMutation,
  useGetPersonsQuery,
} from "@/app/lib/api";
import { translateErrors } from "@/app/lib/errorProcess";

import { Autocomplete, Box, Button, TextField } from "@mui/material";
import { useAppDispatch, useAppSelector } from "@/app/lib/hooks";
import { setModalId, setModalOpen } from "@/app/lib/features/modals";
import { useSnackbarOpen } from "@/app/lib/CustomHooks/useSnackbarOpen";
import { useEffect, useMemo } from "react";
import Typography from "@mui/material/Typography";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { personType } from "../../schemas";
import AddIcon from "@mui/icons-material/Add";
import RefreshIcon from "@mui/icons-material/Refresh";
import { setInvoiceRows } from "@/app/lib/features/invoices";
import { InvoiceRows } from "./InvoiceRows";

const InvoiceForm = ({
  invoice,
  type,
}: {
  invoice?: invoiceType;
  type: "SELL" | "BUY";
}) => {
  const defaultInvoice = useMemo(
    () => ({
      name: "",
      personId: "",
      description: "",
      discount: "0",
      type: type,
      date: new Date(),
      items: [],
      total: "0",
    }),
    [type],
  );

  const {
    handleSubmit,
    reset,
    control,
    setValue,
    watch,
    formState: { errors },
  } = useForm<invoiceType>({
    resolver: zodResolver(invoiceSchema),
    defaultValues: defaultInvoice,
  });
  const dispatch = useAppDispatch();
  const dispatchSetInvoieRows = (input: invoiceItemType[]) =>
    dispatch(setInvoiceRows(input));

  useEffect(() => console.log(errors), [errors]);
  useEffect(() => {
    if (type) setValue("type", type);
  }, [type, setValue]);

  useEffect(() => {
    invoice?.type && setValue("type", invoice?.type!);
    setValue("personId", invoice?.personId || "");
    setValue("discount", invoice?.discount);
    setValue("items", invoice?.items || []);
    invoice?.items && dispatchSetInvoieRows(invoice?.items);
    setValue("date", invoice?.date ? new Date(invoice.date) : new Date());
  }, [invoice]);

  const { data: persons } = useGetPersonsQuery("");
  const snackbarOpen = useSnackbarOpen();
  const [createInvoice, { isLoading }] = useCreateInvoiceMutation();
  const [editInvoice] = useEditInvoiceMutation();
  const items = useAppSelector((state) => state.invoice.existingInvoiceRows);
  useEffect(() => {
    setValue("items", items);
  }, [items]);

  const total = useAppSelector((state) => state?.invoice?.invoiceTotal);
  const isRowEditing = useAppSelector(
    (state) => state?.invoice?.isInvoiceEditing,
  );
  const invoiceHandler = (data: invoiceType) => {
    if (invoice) {
      editInvoice({ ...data, id: invoice?.id, total: total })
        .unwrap()
        .then(() => {
          snackbarOpen({ status: "success" });
          dispatch(setModalOpen(false));
          dispatch(setModalId(""));
          dispatchSetInvoieRows([]);
        })
        .catch((err) => {
          snackbarOpen({ status: "error", message: translateErrors(err) });
        });
    } else {
      createInvoice({
        ...data,
        total: total,
        items: data?.items?.map((item) => ({
          productId: item?.productId,
          price: item?.price?.replaceAll(",", ""),
          count: item?.count?.replaceAll(",", ""),
          discount: item?.discount?.replaceAll(",", ""),
          description: item?.description,
        })),
      })
        .unwrap()
        .then((res) => {
          const width = 500;
          const height = 200;
          const left = window.screen.width / 2 - width / 2;
          const top = window.screen.height / 2 - height / 2;

          window.open(
            `${process.env.NEXT_PUBLIC_BASE_URL}nolayout/invoice-popup/${res.invoiceNumber}/${res.voucherNumber}/${res?.invoiceId}`,
            "_blank",
            `width=${width},height=${height},top=${top},left=${left},resizable=yes,scrollbars=yes`,
          );
          snackbarOpen({ status: "success" });
          reset({
            ...defaultInvoice,
            type: type,
            date: new Date(),
          });
          dispatchSetInvoieRows([]);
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
      onSubmit={handleSubmit(invoiceHandler)}
    >
      <Box className=" w-full">
        <Box className="flex gap-2 pb-4">
          <Controller
            name="personId"
            control={control}
            render={({ field }) => {
              return (
                <Autocomplete
                  size="small"
                  options={persons?.rows ?? []}
                  getOptionLabel={(item: personType) =>`${item?.name} ${item?.firstName} ${item?.phoneNumber}`??""}
                  value={
                    persons?.rows?.find((c) => c.id === field.value) ?? null
                  }
                  onChange={(_, value) => field.onChange(value?.id ?? null)}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label="شخص"
                      error={!!errors?.personId}
                      helperText={errors?.personId?.message}
                    />
                  )}
                  sx={{ width: "100%" }}
                />
              );
            }}
          />
          <Button
            variant="contained"
            onClick={() => {
              dispatch(api.util.invalidateTags(["persons"]));
            }}
          >
            <RefreshIcon />
          </Button>
          <Button
            variant="contained"
            onClick={() => {
              const width = 800;
              const height = 600;

              const left = window.screen.width / 2 - width / 2;
              const top = window.screen.height / 2 - height / 2;

              window.open(
                `${process.env.NEXT_PUBLIC_BASE_URL}admin/persons`,
                "اشخاص",
                `width=${width},height=${height},top=${top},left=${left},resizable=yes,scrollbars=yes`,
              );
            }}
          >
            <AddIcon />
          </Button>
          <Controller
            name="date"
            control={control}
            render={({ field }) => (
              <DatePicker
                label="تاریخ"
                value={field.value}
                onChange={(newValue) => field.onChange(newValue)}
                slotProps={{ textField: { size: "small" } }}
              />
            )}
          />
        </Box>
        <InvoiceRows
          type={type}
          key={items.reduce((acc, current) => {
            return (acc += Number(current?.count));
          }, 0)}
        />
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
            className="w-full"
          />
        )}
      ></Controller>
      {errors.items && (
        <Typography color="error">حداقل یک کالا را وارد کنید</Typography>
      )}
      <Button
        disabled={isRowEditing || !watch("personId")}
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
export { InvoiceForm };
