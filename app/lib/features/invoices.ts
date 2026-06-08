"use client";

import { invoiceItemType } from "@/app/schemas";
import { getInvoiceTotal } from "@/app/utils";
import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

export interface Iinvoice {
  newInvoiceRow: invoiceItemType | null;
  existingInvoiceRows: invoiceItemType[];
  isInvoiceEditing: boolean;
  invoiceTotal: string;
}

const initialState: Iinvoice = {
  newInvoiceRow: null,
  existingInvoiceRows: [],
  isInvoiceEditing: false,
  invoiceTotal: "0",
};

export const invoiceSlice = createSlice({
  name: "invoice",
  initialState,
  reducers: {
    addNewInvoiceRow: (state, action: PayloadAction<invoiceItemType>) => {
      const repeatedProductIdRowIndex = state?.existingInvoiceRows?.findIndex(
        (r) =>
          r.productId == action?.payload?.productId &&
          r.price == action?.payload?.price,
      );
      if (repeatedProductIdRowIndex != -1) {
        const rows = state?.existingInvoiceRows;
        rows[repeatedProductIdRowIndex] = {
          ...rows[repeatedProductIdRowIndex],
          count: (
            Number(rows[repeatedProductIdRowIndex]?.count || "0") +
            Number(action.payload.count || "0")
          ).toString(),
        };
        state.existingInvoiceRows = rows;
      } else {
        state.existingInvoiceRows = [
          ...state?.existingInvoiceRows,
          action.payload,
        ];
      }
      state.invoiceTotal = getInvoiceTotal(state?.existingInvoiceRows);
    },
    setInvoiceRows: (state, action: PayloadAction<invoiceItemType[]>) => {
      state.existingInvoiceRows = action.payload;
      state.invoiceTotal = getInvoiceTotal(state?.existingInvoiceRows);
    },
    updateInvoiceRows: (state, action: PayloadAction<invoiceItemType>) => {
      const rows = [...state?.existingInvoiceRows];
      const existingRowIndex = rows.findIndex(
        (i) => i?.productId == action?.payload?.productId,
      );
      if (existingRowIndex == -1) return;
      rows[existingRowIndex] = {
        productId: action?.payload?.productId,
        price: action?.payload?.price,
        count: action?.payload?.count,
        discount: action?.payload?.discount,
      };
      state.existingInvoiceRows = rows;
      state.invoiceTotal = getInvoiceTotal(state?.existingInvoiceRows);
    },
    deleteInvoiceRow: (state, action: PayloadAction<string>) => {
      state.existingInvoiceRows = state?.existingInvoiceRows.filter(
        (r) => r.productId != action?.payload,
      );
      state.invoiceTotal = getInvoiceTotal(state?.existingInvoiceRows);
    },
    setInvoiceEditing: (state, action: PayloadAction<boolean>) => {
      state.isInvoiceEditing = action?.payload;
    },
  },
});

export const {
  addNewInvoiceRow,
  updateInvoiceRows,
  setInvoiceRows,
  deleteInvoiceRow,
  setInvoiceEditing,
} = invoiceSlice.actions;
export default invoiceSlice.reducer;
