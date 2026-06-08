"use client";

import { voucherItemType } from "@/app/schemas";
import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

export interface Ivoucher {
  newVoucherRow: voucherItemType | null;
  existingVoucherRows: voucherItemType[];
  isVoucherEditing: boolean;
}

const initialState: Ivoucher = {
  newVoucherRow: null,
  existingVoucherRows: [],
  isVoucherEditing: false,
};

export const voucherSlice = createSlice({
  name: "voucher",
  initialState,
  reducers: {
    addNewVoucherRow: (state, action: PayloadAction<voucherItemType>) => {
      state.existingVoucherRows = [
        ...state?.existingVoucherRows,
        action.payload,
      ];
    },
    setVoucherRows: (state, action: PayloadAction<voucherItemType[]>) => {
      state.existingVoucherRows = action.payload;
    },
    updateVoucherRows: (state, action: PayloadAction<voucherItemType>) => {
      const rows = [...state?.existingVoucherRows];
      const existingRowIndex = rows.findIndex((i) => {
        if (i?.accountId) {
          return i?.accountId == action?.payload?.accountId;
        }
        if (i?.personId) {
          return i?.personId == action?.payload?.personId;
        }
      });
      if (existingRowIndex == -1) return;
      rows[existingRowIndex] = {
        accountId: action.payload.accountId,
        personId: action.payload.personId,
        description: action.payload.description,
        debit: action.payload.debit,
        credit: action.payload.credit,
      };
      state.existingVoucherRows = rows;
    },
    deleteVoucherRow: (state, action: PayloadAction<string>) => {
      state.existingVoucherRows = state?.existingVoucherRows.filter((r) => {
        if (r?.accountId) {
          return r?.accountId != action?.payload;
        }
        if (r?.personId) {
          return r?.personId == action?.payload;
        }
      });
    },
    setVoucherEditing: (state, action: PayloadAction<boolean>) => {
      state.isVoucherEditing = action?.payload;
    },
  },
});

export const {
  addNewVoucherRow,
  updateVoucherRows,
  setVoucherRows,
  deleteVoucherRow,
  setVoucherEditing,
} = voucherSlice.actions;
export default voucherSlice.reducer;
