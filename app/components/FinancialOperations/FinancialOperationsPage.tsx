"use client";
import { Box, Tab, Tabs } from "@mui/material";
import { useState } from "react";
import { ReceiptFromPerson } from "./ReceiptFromPerson";
import { PaymentToPerson } from "./PaymentToPerson";
import { BankToBank } from "./BankToBank";
import { CashToBank } from "./CashToBank";
import { BankToCash } from "./BankToCash";
import { BankToCost } from "./BankToCost";
import { VoucherForm } from "../Voucher/VoucherForm";

export const FinancialOperationsPage = () => {
  const [value, setValue] = useState("0");
  return (
    <Box className="mt-20 p-2">
      <Tabs
        value={value}
        onChange={(_, newValue) => {
          setValue(newValue);
        }}
      >
        <Tab value={"0"} label="دریافت از طرف حساب" />
        <Tab value={"1"} label="پرداخت به طرف حساب" />
        <Tab value={"2"} label="بانک به بانک" />
        <Tab value={"3"} label="صندوق به بانک" />
        <Tab value={"4"} label="بانک به صندوق" />
        <Tab value={"5"} label="بانک به هزینه" />
        <Tab value={"6"} label="ثبت سند حسابداری" />
      </Tabs>
      <Box id="contents">{value == "0" && <ReceiptFromPerson />}</Box>
      <Box id="contents">{value == "1" && <PaymentToPerson />}</Box>
      <Box id="contents">{value == "2" && <BankToBank />}</Box>
      <Box id="contents">{value == "3" && <CashToBank />}</Box>
      <Box id="contents">{value == "4" && <BankToCash />}</Box>
      <Box id="contents">{value == "5" && <BankToCost />}</Box>
      <Box id="contents">{value == "6" && <VoucherForm />}</Box>
    </Box>
  );
};
