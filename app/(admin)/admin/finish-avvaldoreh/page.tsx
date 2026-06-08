"use client";
import { CircularProgress } from "@mui/material";
import { Box } from "@mui/material";
import { useEffect, useState } from "react";
import { InsideModal } from "@/app/components/Surface/ModalInside";
import { VoucherForm } from "@/app/components/Voucher/VoucherForm";
import { useAppDispatch } from "@/app/lib/hooks";
import { setVoucherRows } from "@/app/lib/features/vouchers";
import {
  accountType,
  bankType,
  personType,
  voucherItemType,
} from "@/app/schemas";
import {
  useGetAccountsQuery,
  useGetBanksQuery,
  useGetChecksQuery,
  useGetPersonsQuery,
  useGetProductsForAccountsQuery,
  useGetProductsQuery,
} from "@/app/lib/api";
import {
  FormatNumber,
  GetProductsCountPriceSum,
  GetRestOfBalanceOfVoucherRows,
} from "@/app/utils";

const page = () => {
  const [loading, setLoading] = useState(false);

  const { data: accounts, isFetching: accountsIsFetching } =
    useGetAccountsQuery("");

  const { data: payableChecks, isFetching: payabaleChecksIsFetching } =
    useGetChecksQuery("?filter=type&filter_operand==&filter_condition=Payable");

  const { data: recievableChecks, isFetching: recievableChecksIsFetching } =
    useGetChecksQuery(
      "?filter=type&filter_operand==&filter_condition=Receivable",
    );

  const { data: banks, isFetching: banksIsFetching } = useGetBanksQuery("");

  const { data: creditPersons, isFetching: creditPersonsIsFetching } =
    useGetPersonsQuery("?filter=credit&filter_operand=>&filter_condition=0");

  const { data: debitPersons, isFetching: debitPersonsIsFetching } =
    useGetPersonsQuery("?filter=debit&filter_operand=>&filter_condition=0");

  const { data: products, isFetching: productsIsFetching } =
    useGetProductsForAccountsQuery("");

  const dispatch = useAppDispatch();
  const setVoucherRowsDispatch = (rows: voucherItemType[]) =>
    dispatch(setVoucherRows(rows));

  useEffect(() => {
    if (
      !accounts ||
      !banks ||
      !products ||
      !creditPersons ||
      !debitPersons ||
      !payableChecks ||
      !recievableChecks
    ) {
      setLoading(true);
      return;
    }
    setLoading(false);

    const rows: voucherItemType[] = [];

    // صندوق اصلی
    rows.push({
      accountId: accounts.rows?.find((a: accountType) => a.code == "110101")
        ?.id,
      description: "سند افتتاحیه",
      debit: "0",
      credit: "0",
    });

    // بانک‌ها
    banks?.rows?.forEach((bank: bankType) => {
      rows.push({
        accountId: accounts.rows?.find(
          (a) => a.name === `${bank.name}-${bank.branch}-${bank.number}`,
        )?.id,
        description: `سند افتتاحیه`,
        debit: bank.firstBalance,
        credit: "0",
      });
    });

    //بستانکاران
    const creditPersonsSum = creditPersons?.rows?.reduce(
      (acc, curr) => (acc += Number(curr?.credit?.replaceAll(",", ""))),
      0,
    );
    rows.push({
      accountId: accounts.rows?.find((a: accountType) => a.code == "210101")
        ?.id,
      personId: "",
      description: `سند افتتاحیه`,
      credit: FormatNumber(creditPersonsSum?.toString()),
      debit: "0",
    });
    //بدهکاران
    const debitPersonsSum = debitPersons?.rows?.reduce(
      (acc, curr) => (acc += Number(curr?.debit?.replaceAll(",", ""))),
      0,
    );
    rows.push({
      accountId: accounts.rows?.find((a: accountType) => a.code == "110401")
        ?.id,
      personId: "",
      description: `سند افتتاحیه`,
      debit: FormatNumber(debitPersonsSum?.toString()),
      credit: "0",
    });
    // موجودی انبار اصلی
    rows.push({
      accountId: accounts.rows?.find((a: accountType) => a.code == "110601")
        ?.id,
      description: "سند افتتاحیه",
      credit: "0",
      debit: FormatNumber(
        GetProductsCountPriceSum(products?.rows ?? [])?.toString(),
      ),
    });

    //چکهای پرداختنی
    const payableChecksSum = payableChecks?.rows?.reduce((acc, curr) => {
      acc += Number(curr?.amount?.replaceAll(",", ""));
      return acc;
    }, 0);
    rows.push({
      accountId: accounts.rows?.find((a: accountType) => a.code == "210201")
        ?.id,
      description: "سند افتتاحیه",
      debit: "0",
      credit: FormatNumber(payableChecksSum?.toString()),
    });

    // چکهای دریافتنی
    const recievableChecksSum = recievableChecks?.rows?.reduce((acc, curr) => {
      acc += Number(curr?.amount?.replaceAll(",", ""));
      return acc;
    }, 0);
    rows.push({
      accountId: accounts.rows?.find((a: accountType) => a.code == "110501")
        ?.id,
      description: "سند افتتاحیه",
      debit: FormatNumber(recievableChecksSum?.toString()),
      credit: "0",
    });
    const balance = GetRestOfBalanceOfVoucherRows(rows);
    rows.push({
      accountId: accounts.rows?.find((a: accountType) => a.code == "310101")
        ?.id,
      description: "سند افتتاحیه",
      debit: "0",
      credit: FormatNumber(balance?.credit?.toString()),
    });
    setVoucherRowsDispatch(rows);
  }, [
    accounts,
    banks,
    creditPersons,
    debitPersons,
    products,
    recievableChecks,
    payableChecks,
  ]);

  return (
    <InsideModal>
      {accountsIsFetching ||
      banksIsFetching ||
      creditPersonsIsFetching ||
      debitPersonsIsFetching ||
      productsIsFetching ||
      payabaleChecksIsFetching ||
      recievableChecksIsFetching ||
      loading ? (
        <Box className="h-36 grid place-items-center">
          <CircularProgress />
        </Box>
      ) : (
        <VoucherForm />
      )}
    </InsideModal>
  );
};
export default page;
