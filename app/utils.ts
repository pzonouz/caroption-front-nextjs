"use client";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import {
  setSnackbarMessage,
  setSnackbarOpen,
  setSnackbarSeverity,
} from "./lib/features/snackbar";
import { useAppDispatch } from "./lib/hooks";
import {
  invoiceItemType,
  personType,
  productType,
  voucherItemType,
} from "./schemas";
import { format, isDate, isValid } from "date-fns-jalali";
import { debitCreditType } from "./components/Data/AvvalDorehPersonEdit";
import { DateBuilderReturnType } from "@mui/x-date-pickers";
import { Endpoint } from "next/dist/build/swc/types";
import { EndpointBuilder } from "@reduxjs/toolkit/query";
import { capitalize } from "@mui/material";

export const Slugify = (str: string) =>
  str
    .toString()
    .trim()
    .toLowerCase()
    // .normalize("NFD")
    // .replace(/[\u0300-\u036f]/g, "")
    // .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .replace(" ", "_");
export const SnackbarOpen = ({
  status,
  message,
}: {
  status: "success" | "error";
  message?: string;
}) => {
  const dispatch = useAppDispatch();
  dispatch(setSnackbarSeverity(status));
  if (message && status == "success") {
    dispatch(setSnackbarMessage("با موفقیت انجام شد"));
  }
  if (message && status == "error") {
    dispatch(setSnackbarMessage("با شسکت مواجه شد"));
  }
  dispatch(setSnackbarOpen(true));
};
export const NormalizeForFront = (
  inputObject: any,
  arrayFields?: string[],
  booleanFields?: string[],
) => {
  if (!inputObject) return null;

  const entries = Object.entries(inputObject);
  const outputObject: any = {};

  entries.forEach(([key, value]) => {
    if (value == null) {
      // Check for null or undefined
      // If this is the specified array field, set to empty array
      if (arrayFields?.includes(key)) {
        outputObject[key] = [];
      } else if (booleanFields?.includes(key)) {
        outputObject[key] = false;
      } else {
        outputObject[key] = "";
      }
    } else {
      outputObject[key] = value; // Keep original value
    }
  });

  return outputObject;
};
export const NormalizeForBack = (
  inputObject: any,
  booleanFields?: string[],
) => {
  if (!inputObject) return null;

  const entries = Object.entries(inputObject);
  const outputObject: typeof inputObject = {};

  entries.forEach(([key, value]) => {
    if (booleanFields?.includes(key)) {
      outputObject[key] = value === "" ? null : Boolean(value);
    } else {
      outputObject[key] = value === "" ? null : value;
    }
  });

  return outputObject;
};

export const getInvoiceTotal = (rows: invoiceItemType[]) => {
  const total = rows?.reduce((acc, current) => {
    const price = Number(current?.price?.replaceAll(",", "")) || 0;
    const count = Number(current?.count?.replaceAll(",", "")) || 0;
    const discount = Number(current?.discount?.replaceAll(",", "")) || 0;
    const priceCountWithDiscount = price * count - discount;
    return acc + priceCountWithDiscount;
  }, 0);

  return FormatNumber(String(total));
};

export const FormatNumber = (value: string | undefined) => {
  const v = value ?? "0";
  const isNegative = v.trim().startsWith("-");

  const digits = v.replace(/\D/g, ""); // keep only digits

  const formatted = digits
    .replace(/^0+(?=\d)/, "") // optional: trim leading zeros
    .replace(/\B(?=(\d{3})+(?!\d))/g, ",");

  if (!formatted) return "0";

  return isNegative ? `${formatted}-` : formatted;
};

export const FormatNumbersInsideText = (value: string) => {
  // First, remove existing commas so we don't mess up the formatting
  const textWithoutCommas = value.replace(/,/g, "");

  // Find continuous blocks of digits and add commas to them
  return textWithoutCommas.replace(/\d+/g, (match) => {
    return match.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  });
};
export const OperandToPesian = (operand: string) => {
  let output = "";
  switch (operand) {
    case "contains":
      output = "شامل";
      break;
    case "notcontains":
      output = "شامل";
      break;
    case "<":
      output = "کوچکتر از";
      break;
    case ">":
      output = "بزرگتر از";
      break;
    case "<=":
      output = "کوچکتر مساوی";
      break;
    case ">=":
      output = "بزرگترمساوی";
      break;
    case "=":
      output = "مساوی";
      break;
  }
  return output;
};
export const ConditionToEnglish = (condition: string) => {
  if (isDate(new Date(condition))) {
    return condition.split("T")[0];
  }
  switch (condition) {
    case "بله":
      return true;
    case "خیر":
      return false;
    default:
      return condition;
  }
};
export const ConditionToPersian = (condition: string) => {
  const isDateString = /^\d{4}-\d{2}-\d{2}$/;

  if (isDateString.test(condition)) {
    const date = new Date(condition);

    if (isValid(date)) {
      return format(date, "yyyy/MM/dd");
    }
  }

  switch (condition) {
    case "true":
      return "بله";
    case "false":
      return "خیر";
    default:
      return condition;
  }
};
export const ToEnglishDigits = (value: string) =>
  value.replace(/[۰-۹٠-٩]/g, (d) =>
    ("۰۱۲۳۴۵۶۷۸۹٠١٢٣٤٥٦٧٨٩".indexOf(d) % 10).toString(),
  );

export const PriceCount = (price: string, count: string): string => {
  return FormatNumber(
    (
      Number(count?.replaceAll(",", "")) * Number(price?.replaceAll(",", ""))
    ).toString(),
  );
};

export const Total = (discount: string, priceCount: string): string => {
  return FormatNumber(
    (
      Number(priceCount?.replaceAll(",", "")) -
      Number(discount?.replaceAll(",", ""))
    ).toString(),
  );
};
export const Banks = [
  "ملت",
  "ملی",
  "تجارت",
  "سپه",
  "صادرات",
  "شهر",
  "سرمایه",
  "مهر",
  "رفاه",
  "گردشگری",
  "کشاورزی",
  "سینا",
  "مسکن",
  "سامان",
];
export const Range = (start: number, end: number): string[] =>
  Array.from({ length: end - start + 1 }, (_, i) => (start + i).toString());

export const SubtractArrays = (a: string[], b: readonly string[]) => {
  const setB = new Set(b);
  return a.filter((x: string) => !setB.has(x));
};

export const ValidateShabaWithoutIR = (sheba: string) => {
  // باید 24 رقم باشد
  if (!/^\d{24}$/.test(sheba)) return false;

  const iban = "IR" + sheba;

  // انتقال 4 کاراکتر اول به انتها
  const rearranged = iban.slice(4) + iban.slice(0, 4);

  // تبدیل حروف به عدد
  const converted = rearranged.replace(/[A-Z]/g, (c) => c.charCodeAt(0) - 55);

  // محاسبه mod 97 برای عدد بزرگ
  let remainder = converted;
  while (remainder.length > 2) {
    remainder = (parseInt(remainder.slice(0, 9), 10) % 97) + remainder.slice(9);
  }

  return parseInt(remainder, 10) % 97 === 1;
};
export const GetRestOfBalanceOfVoucherRows = (
  voucherRows: voucherItemType[],
) => {
  const restOfBalance = voucherRows.reduce((acc, current) => {
    acc += Number(current?.debit?.replaceAll(",", ""));
    acc -= Number(current?.credit?.replaceAll(",", ""));
    return acc;
  }, 0);
  if (restOfBalance > 0) {
    return { debit: 0, credit: restOfBalance };
  }
  if (restOfBalance < 0) {
    return { debit: restOfBalance, credit: 0 };
  }
  if (restOfBalance == 0) {
    return { debit: 0, credit: 0 };
  }
};
export const GetProductsCountPriceSum = (products: productType[]) => {
  const NotGeneratedProducts = products?.filter(
    (product: productType) => !product.generated,
  );
  const sum = NotGeneratedProducts?.reduce((acc, curr) => {
    if (curr?.isService) {
    } else {
      acc +=
        Number(curr?.count?.replaceAll(",", "")) *
        Number(curr?.buyPrice?.replaceAll(",", ""));
    }
    return acc;
  }, 0);
  return sum;
};

export const ExportToExcel = (data: any[]) => {
  const worksheet = XLSX.utils.json_to_sheet(data);
  const workbook = XLSX.utils.book_new();

  XLSX.utils.book_append_sheet(workbook, worksheet, "Report");

  const excelBuffer = XLSX.write(workbook, {
    bookType: "xlsx",
    type: "array",
  });

  const fileData = new Blob([excelBuffer], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheet.sheet",
  });

  saveAs(fileData, "report.xlsx");
};

export const getDebitCreditOfPerson = (person: personType): debitCreditType => {
  if (!person) {
    return "Debit";
  }
  if (Number(person?.debit?.replaceAll(",", "")) > 0) {
    return "Debit";
  } else if (Number(person?.credit?.replaceAll(",", "")) > 0) {
    return "Credit";
  } else {
    return "Credit";
  }
};
type MyBaseQuery = any;

export const CreateCrudApi = <T extends { id?: string | null | undefined }>({
  builder,
  url,
  name,
  tag,
  otherTags,
}: {
  builder: EndpointBuilder<MyBaseQuery, string, string>;
  url: string;
  name: string;
  tag: string;
  otherTags: string[];
}) => {
  type pluralType = { rows: T[]; count: string };
  return {
    functions: {
      [`get${capitalize(url)}`]: builder.query<pluralType, string | null>({
        query: (query) => {
          if (query) return `${url}${query}`;
          return url;
        },
        providesTags: [tag, ...otherTags],
      }),
      [`get${name}`]: builder.query<T, string>({
        query: (id: string) => `${url}/${id}`,
        providesTags: (_r, _e, id) => [{ type: tag, id }],
      }),
      [`create$${name}`]: builder.mutation<void, Partial<T>>({
        query: ({ ...post }) => ({
          url: url,
          method: "POST",
          body: post,
        }),
        invalidatesTags: [tag, ...otherTags],
      }),
      [`edit${name}`]: builder.mutation<void, Partial<T> & Pick<T, "id">>({
        query: ({ id, ...patch }) => ({
          url: `${url}/${id}`,
          method: "PATCH",
          body: patch,
        }),
        invalidatesTags: (_r, _e, { id }) => [
          tag,
          { type: tag, id: id ?? undefined },
        ],
      }),
      [`delete${name}`]: builder.mutation<void, Pick<T, "id">>({
        query: ({ id }) => ({
          url: `${url}/${id}`,
          method: "DELETE",
        }),
        invalidatesTags: (_r, _e, { id }) => [
          tag,
          { type: tag, id: id ?? undefined },
        ],
      }),
    },
    exports: [`useGet${capitalize(url)}Query`, `useGet${name}Query`],
  };
};
