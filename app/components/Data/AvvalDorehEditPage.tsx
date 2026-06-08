"use client";
import { Box, Tab, Tabs } from "@mui/material";
import { useState } from "react";
import { AvvalDorehProductEdit } from "./AvvalDorehProductEdit";
import { AvvalDorehPersonEdit } from "./AvvalDorehPersonEdit";
import { AvvalDorehBankEdit } from "./AvvalDorehBankEdit";
import { AvvalDorehCashEdit } from "./AvvalDorehCashEdit";

export const AvvalDorehEditPage = () => {
  const [value, setValue] = useState("0");
  return (
    <Box className="mt-20 p-2">
      <Tabs
        value={value}
        onChange={(_, newValue) => {
          setValue(newValue);
        }}
      >
        <Tab value={"0"} label="ویرایش قیمت و تعداد کالا" />
        <Tab value={"1"} label="ویرایش مانده اشخاص" />
        <Tab value={"2"} label="ویرایش مانده بانک" />
        <Tab value={"3"} label="ویرایش مانده صندوق" />
      </Tabs>
      <Box id="contents">{value == "0" && <AvvalDorehProductEdit />}</Box>
      <Box id="contents">{value == "1" && <AvvalDorehPersonEdit />}</Box>
      <Box id="contents">{value == "2" && <AvvalDorehBankEdit />}</Box>
      <Box id="contents">{value == "3" && <AvvalDorehCashEdit />}</Box>
    </Box>
  );
};
