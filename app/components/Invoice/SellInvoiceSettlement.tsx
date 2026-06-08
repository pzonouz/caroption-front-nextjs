"use client";
import {
  api,
  useGetBanksQuery,
  useGetChecksQuery,
  useGetInvoicesQuery,
  useGetPersonsQuery,
} from "@/app/lib/api";
import {
  checkType,
  invoiceSettlementSchema,
  invoiceSettlementType,
  invoiceType,
} from "@/app/schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Autocomplete,
  Box,
  Button,
  Checkbox,
  CircularProgress,
  Switch,
  TextField,
} from "@mui/material";
import { Controller, useForm } from "react-hook-form";
import AddIcon from "@mui/icons-material/Add";
import ArrowUp from "@mui/icons-material/ArrowUpward";
import { format } from "date-fns-jalali";
import { useEffect, useMemo, useState } from "react";
import { PopupWindow } from "../Data/PopupWindow";
import { FormatNumber, NormalizeForBack } from "@/app/utils";
import { DatePicker } from "@mui/x-date-pickers";
import { useAppDispatch } from "@/app/lib/hooks";
import {
  setSnackbarMessage,
  setSnackbarOpen,
  setSnackbarSeverity,
} from "@/app/lib/features/snackbar";

export const SellInvoiceSettlement = ({
  invoice,
}: {
  invoice?: invoiceType;
}) => {
  const defaultValues = useMemo(
    () => ({
      invoiceId: invoice?.id ?? "",
      date: new Date(),
      personId: invoice?.personId ?? "",
      bankId: "",
      bank: "",
      cash: "",
      checks: [],
      POS: false,
      total: invoice?.total ?? "",
      rest: "",
      number: invoice?.number ?? "",
    }),
    [],
  );
  const {
    handleSubmit,
    getValues,
    setValue,
    control,
    watch,
    formState: { errors },
  } = useForm<invoiceSettlementType>({
    resolver: zodResolver(invoiceSettlementSchema),
    values: defaultValues,
  });
  const dispatch = useAppDispatch();
  const [checksOpen, setChecksOpen] = useState(false);
  const [selectedChecks, setSelectedChecks] = useState<checkType[]>([]);
  const [checksTotal, setChecksTotal] = useState("0");
  const [loading, setLoading] = useState(false);
  const { data: persons, isFetching: isPersonsFetching } =
    useGetPersonsQuery("");
  const { data: banks, isFetching: isBanksFetching } = useGetBanksQuery("");
  const { data: checks, isFetching: isChecksFetching } = useGetChecksQuery(
    "?filter=type&filter_operand==&filter_condition=Receivable",
  );
  const { data: invoices, isFetching: isInvoiceFetching } = useGetInvoicesQuery(
    "?filter=type&filter_operand==&filter_condition=SELL",
  );
  useEffect(() => {
    const totalCheck = selectedChecks
      ?.reduce((acc, curr) => {
        acc += Number(curr?.amount.replaceAll(",", ""));
        return acc;
      }, 0)
      ?.toString();
    setChecksTotal(totalCheck);
    setValue("checks", selectedChecks);
  }, [selectedChecks]);

  useEffect(() => {
    console.log("errors", errors);
  }, [errors]);

  return (
    <Box className="p-4">
      {isPersonsFetching ||
      isBanksFetching ||
      isChecksFetching ||
      isInvoiceFetching ? (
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
              `${process.env.NEXT_PUBLIC_BACKEND_URL}/financial_operations/sell_invoice_settlement`,
              { method: "POST", body: JSON.stringify(NormalizeForBack(data)) },
            )
              .then((res) => {
                if (res.ok) {
                  dispatch(setSnackbarSeverity("success"));
                  dispatch(setSnackbarMessage("با موفقیت انجام شد"));
                  dispatch(setSnackbarOpen(true));
                  dispatch(api.util.invalidateTags(["invoices"]));
                  setLoading(false);
                  window.close();
                } else {
                  res.text().then((res) => {
                    dispatch(setSnackbarSeverity("error"));
                    dispatch(setSnackbarMessage(res));
                    dispatch(setSnackbarOpen(true));
                    dispatch(api.util.invalidateTags(["invoices"]));
                    setLoading(false);
                  });
                }
              })
              .catch((err) => {
                dispatch(setSnackbarSeverity("error"));
                dispatch(setSnackbarMessage(err));
                dispatch(setSnackbarOpen(true));
                setLoading(false);
              });
          })}
        >
          <Box className="flex flex-row gap-2 ">
            {invoice ? (
              <Controller
                control={control}
                name="number"
                render={({ field }) => (
                  <TextField
                    label="شماره فاکتور"
                    size="small"
                    {...field}
                    disabled
                  />
                )}
              ></Controller>
            ) : (
              <Controller
                control={control}
                name="invoiceId"
                render={({ field }) => (
                  <Autocomplete
                    fullWidth
                    size="small"
                    {...field}
                    options={invoices?.rows ?? []}
                    getOptionLabel={(item) =>
                      `${FormatNumber(item?.total ?? "")} - ${item.number} - ${persons?.rows?.find((i) => i.id == item?.personId)?.name}`
                    }
                    value={
                      (invoices?.rows ?? [])?.find(
                        (i) => i.id == field?.value,
                      ) ?? null
                    }
                    onChange={(_, value) => {
                      field.onChange(value?.id ?? null);
                      setValue(
                        "personId",
                        persons?.rows?.find((i) => i.id == value?.personId)
                          ?.id ?? "",
                      );
                      setValue("total", value?.total ?? "0");
                    }}
                    renderInput={(params) => (
                      <TextField
                        label="فاکتور فروش"
                        {...params}
                        helperText={errors?.invoiceId?.message}
                        error={!!errors?.invoiceId}
                      ></TextField>
                    )}
                  />
                )}
              ></Controller>
            )}
            <Controller
              control={control}
              name="date"
              render={({ field }) => (
                <DatePicker
                  label="تاریخ"
                  {...field}
                  slotProps={{ textField: { size: "small" } }}
                  className="w-48"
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
                  disabled={!!watch("invoiceId") || !!invoice}
                  size="small"
                  value={FormatNumber(invoice?.total ?? "0")}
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
            <Controller
              disabled={!!invoice || !!watch("invoiceId")}
              control={control}
              name="personId"
              render={({ field }) => (
                <Autocomplete
                  fullWidth
                  size="small"
                  {...field}
                  options={persons?.rows ?? []}
                  getOptionLabel={(item) =>
                    `${item?.name} - ${item?.firstName}`
                  }
                  value={
                    (persons?.rows ?? [])?.find((i) => i.id == field?.value) ??
                    null
                  }
                  onChange={(_, value) => field.onChange(value?.id ?? null)}
                  renderInput={(params) => (
                    <TextField
                      label="نام طرف حساب"
                      {...params}
                      helperText={errors?.personId?.message}
                      error={!!errors?.personId}
                    ></TextField>
                  )}
                />
              )}
            ></Controller>
          </Box>
          <Box className="flex flex-row gap-2">
            <Controller
              control={control}
              name="bankId"
              render={({ field }) => (
                <Autocomplete
                  fullWidth
                  size="small"
                  {...field}
                  options={banks?.rows ?? []}
                  getOptionLabel={(item) => `${item?.name}`}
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
              name="bank"
              render={({ field }) => (
                <TextField
                  disabled={watch("bankId") && watch("total") ? false : true}
                  size="small"
                  value={FormatNumber(field?.value)}
                  onChange={(e) => {
                    const raw = e.target.value.replace(/,/g, "");
                    if (
                      Number(raw) >
                      Number(getValues("total").replaceAll(",", ""))
                    ) {
                      return;
                    }
                    field.onChange(raw);
                  }}
                  label="مبلغ بانک"
                  fullWidth
                  onKeyDown={(e) => {
                    if (e.key == " ") {
                      const bank =
                        Number(getValues("total")?.replaceAll(",", "")) -
                        Number(getValues("rest")?.replaceAll(",", "") ?? 0) -
                        Number(getValues("cash")?.replaceAll(",", "")) -
                        Number(checksTotal);
                      setValue("bank", bank?.toString());
                    }
                  }}
                />
              )}
            ></Controller>
            <Box className="flex gap-2 items-center">
              <Box>کارتخوان</Box>
              <Switch name="POS" />
            </Box>
          </Box>
          <Box className="flex flex-col items-start min-w-sm max-w-2xl">
            <Box className="flex flex-row items-center">
              {checksOpen ? (
                <Button
                  onClick={() => setChecksOpen(false)}
                  startIcon={<ArrowUp />}
                >
                  بستن
                </Button>
              ) : (
                <Button
                  onClick={() => setChecksOpen(true)}
                  startIcon={<AddIcon />}
                >
                  افزودن چک
                </Button>
              )}
              <Box className="text-blue-500 px-2 flex gap-2">
                <Box>مجموع مبلغ:</Box>
                <Box>{FormatNumber(checksTotal)}</Box>
              </Box>
            </Box>
            {checksOpen && (
              <Box id="all-payable-checks" className="w-full">
                <Box
                  id="header"
                  className="flex items-center gap-3 justify-around w-full bg-slate-700 text-white "
                >
                  <Box className="w-4"></Box>
                  <Box className="flex items-center justify-around w-full">
                    <Box>شماره چک</Box>
                    <Box>مبلغ</Box>
                    <Box>سررسید</Box>
                  </Box>
                </Box>
                <Box>
                  {checks?.rows?.map((check) => (
                    <Box
                      key={check?.id}
                      id="check-row"
                      className="flex items-center justify-around odd:bg-slate-200 px-4"
                    >
                      <Checkbox
                        checked={selectedChecks.some(
                          (i: checkType) => i?.id == check.id,
                        )}
                        className="w-4"
                        onChange={() => {
                          const exist = selectedChecks.some(
                            (i: checkType) => i?.id == check.id,
                          );
                          if (exist) {
                            setSelectedChecks((prev) =>
                              prev.filter((c: checkType) => c?.id != check.id),
                            );
                          } else {
                            if (
                              Number(checksTotal.replaceAll(",", "")) +
                                Number(check?.amount?.replaceAll(",", "")) >
                              Number(getValues("total")?.replaceAll(",", ""))
                            ) {
                              alert("مبلغ چک بیشتر از مبلغ کل");
                              return;
                            }
                            setSelectedChecks((prev) => [...prev, check]);
                          }
                        }}
                      />
                      <Box className="flex items-center justify-around w-full pr-2">
                        <Box className="min-w-28">{check?.checkNumber}</Box>
                        <Box>{check?.amount}</Box>
                        <Box>{format(check?.dueDate, "yyyy/MM/dd")}</Box>
                      </Box>
                    </Box>
                  ))}
                </Box>
                <Box className="flex flex-row gap-2 pb-4">
                  <PopupWindow tag="checks" route="checks" title="چکها" />
                </Box>
              </Box>
            )}
          </Box>
          <Box className="flex flex-row w-full gap-2">
            <Controller
              control={control}
              name="cash"
              render={({ field }) => (
                <TextField
                  size="small"
                  value={FormatNumber(field?.value)}
                  onChange={(e) => {
                    const raw = e.target.value.replace(/,/g, "");
                    if (
                      Number(raw) >
                      Number(getValues("total").replaceAll(",", ""))
                    ) {
                      return;
                    }
                    field.onChange(raw);
                  }}
                  onKeyDown={(e) => {
                    if (e.key == " ") {
                      const cash =
                        Number(getValues("total")?.replaceAll(",", "")) -
                        Number(getValues("rest")?.replaceAll(",", "") ?? 0) -
                        Number(getValues("bank")?.replaceAll(",", "")) -
                        Number(checksTotal);
                      setValue("cash", cash?.toString());
                    }
                  }}
                  label="نقد"
                  fullWidth
                />
              )}
            ></Controller>
            <Controller
              control={control}
              name="rest"
              render={({ field }) => (
                <TextField
                  size="small"
                  value={FormatNumber(field?.value)}
                  onKeyDown={(e) => {
                    if (e.key == " ") {
                      const rest =
                        Number(getValues("total")?.replaceAll(",", "")) -
                        Number(getValues("cash")?.replaceAll(",", "") ?? 0) -
                        Number(getValues("bank")?.replaceAll(",", "")) -
                        Number(checksTotal);
                      setValue("rest", rest?.toString());
                    }
                  }}
                  onChange={(e) => {
                    const raw = e.target.value.replace(/,/g, "");
                    field.onChange(raw);
                  }}
                  label="مانده"
                  fullWidth
                />
              )}
            ></Controller>
          </Box>
          <Button
            disabled={
              Number(checksTotal) +
                Number(watch("bank").replaceAll(",", "")) +
                Number(watch("cash").replaceAll(",", "")) +
                Number(watch("rest").replaceAll(",", "")) !=
              Number(watch("total").replaceAll(",", ""))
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
