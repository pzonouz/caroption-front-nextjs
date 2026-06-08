"use client";
import {
  Autocomplete,
  Box,
  Button,
  CircularProgress,
  TextField,
} from "@mui/material";
import { ActivitiesDetailsPage } from "./ActivitiesDetailsPage";

export const CashesActivitiesDetailsPage = () => {
  return (
    <ActivitiesDetailsPage
      data={[{ name: "صندوق اصلی", value: "110101" }]}
      loading={false}
      routePath="cash"
      keyColumns={["name"]}
    />
  );
};
