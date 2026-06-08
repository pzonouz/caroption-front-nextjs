import { useGetProductsForAccountsQuery } from "@/app/lib/api";
import { useAppDispatch, useAppSelector } from "@/app/lib/hooks";
import { invoiceItemType, productType } from "@/app/schemas";
import { FormatNumber, PriceCount, Total } from "@/app/utils";
import { Autocomplete, Box, TextField, Tooltip } from "@mui/material";
import { KeyboardEvent, useEffect, useMemo, useState } from "react";
import clsx from "clsx";
import {
  addNewInvoiceRow,
  updateInvoiceRows,
} from "@/app/lib/features/invoices";
import { PopupWindow } from "../Data/PopupWindow";

export const InvoiceRow = ({
  type,
  row,
  invoiceType,
}: {
  type: "CREATE" | "EDIT";
  row?: invoiceItemType;
  invoiceType: "BUY" | "SELL";
}) => {
  const dispatch = useAppDispatch();

  const existingInvoiceRows = useAppSelector(
    (state) => state?.invoice.existingInvoiceRows,
  );
  const dispatchUpdateRows = (input: invoiceItemType) => {
    dispatch(updateInvoiceRows(input));
  };

  const dispatchAddNewRow = (input: invoiceItemType) =>
    dispatch(addNewInvoiceRow(input));

  const [productId, setProductId] = useState(row?.productId || "");
  const [price, setPrice] = useState(row?.price || "");
  const [open, setOpen] = useState(false);
  const [count, setCount] = useState(row?.count || "1");
  const [discount, setDiscount] = useState(FormatNumber(row?.discount || "0"));
  const [percentDiscount, setPercentDiscount] = useState("0");
  const [isRowEditing, setIsRowEditing] = useState(false);

  // Helper to get total base price (price × count)
  const getBasePrice = () => {
    return (
      Number(price.replaceAll(",", "")) * Number(count.replaceAll(",", ""))
    );
  };

  // When editing an existing row, initialize discount + percent correctly
  useEffect(() => {
    if (row) {
      if (row.productId) setProductId(row.productId);
      if (row.price) setPrice(FormatNumber(row.price));
      if (row.count) setCount(FormatNumber(row.count));
      if (row.discount) setDiscount(FormatNumber(row.discount));

      const base =
        Number((row?.price || "0").replaceAll(",", "")) *
        Number((row?.count || "1").replaceAll(",", ""));
      if (base > 0 && row.discount) {
        const discountNumber = Number(row.discount.replaceAll(",", ""));
        const percent = (discountNumber / base) * 100;
        setPercentDiscount(percent.toFixed(2));
      } else {
        setPercentDiscount("0");
      }
    }
  }, [row]);

  // Query setup

  const { data: fetchedProducts } = useGetProductsForAccountsQuery("");

  // Filter in the frontend based on the invoice type
  const products: productType[] = useMemo(() => {
    if (!fetchedProducts) return [];

    if (invoiceType === "SELL" && type === "CREATE") {
      return fetchedProducts?.rows?.filter(
        // Keep if count > 0 OR if it's a service
        (product) =>
          Number(product.currentCount) > 0 || product.isService === true,
      );
    }

    return fetchedProducts?.rows;
  }, [fetchedProducts, invoiceType, type]);
  // Focus management
  const getFocus = () => {
    if (type === "CREATE") {
      setTimeout(() => {
        const allAutocompleteInputs =
          document.querySelectorAll<HTMLInputElement>(
            ".MuiAutocomplete-root input",
          );
        const lastInput =
          allAutocompleteInputs[allAutocompleteInputs.length - 1];
        lastInput?.focus();
      }, 0);
    }
  };

  // Keyboard behavior for adding/updating rows
  function pressTabBehavior(
    e: KeyboardEvent<HTMLDivElement>,
    type: "CREATE" | "EDIT",
  ) {
    if (e.key === "Tab") {
      e.stopPropagation();
      if (!productId) {
        alert("کالا نمیتواند خالی باشد");
        return;
      }
      if (Number(price?.replaceAll(",", "")) == 0) {
        alert("قیمت نمیتواند صفر باشد");
        return;
      }
      if (type === "CREATE") {
        dispatchAddNewRow({ productId, count, price, discount });
        getFocus();
      } else {
        dispatchUpdateRows({ productId, count, price, discount });
      }
    }
    setIsRowEditing(false);
  }

  function pressEnterBehavior(
    e: KeyboardEvent<HTMLDivElement>,
    type: "CREATE" | "EDIT",
  ) {
    if (e.key === "Enter") {
      e.stopPropagation();
      e.preventDefault();
      if (!productId) {
        alert("کالا نمیتواند خالی باشد");
        return;
      }
      if (Number(price?.replaceAll(",", "")) == 0) {
        alert("قیمت نمیتواند صفر باشد");
        return;
      }
      if (type === "CREATE") {
        dispatchAddNewRow({ productId, count, price, discount });
        getFocus();
      } else {
        dispatchUpdateRows({ productId, count, price, discount });
      }
    }
    setIsRowEditing(false);
  }

  // ---------------------------------------------------------------------------

  const getTooltipTitle = () => {
    const product = products?.find((p) => p.id == productId);
    return (
      <Box className="">
        <Box className="flex flex-row gap-1 items-center">
          <Box>قیمت خرید:</Box>
          <Box>{FormatNumber(product?.buyPrice || "")}</Box>
        </Box>
        <Box className="flex flex-row gap-1 items-center">
          <Box>تعداد:</Box>
          <Box>{product?.currentCount}</Box>
        </Box>
      </Box>
    );
  };
  return (
    <Box
      className={`flex gap-2 p-2 ${clsx({ "bg-violet-300": isRowEditing })}`}
    >
      {/* Product selector */}
      <Tooltip title={getTooltipTitle()}>
        <Autocomplete
          disabled={type === "EDIT"}
          size="small"
          open={open}
          onOpen={() => setOpen(true)}
          onClose={() => setOpen(false)}
          options={products?.map((i) => i?.id) ?? []}
          getOptionLabel={(item) => {
            const product = products?.find((p) => p.id === item);
            return `${product?.name || ""}`;
          }}
          value={productId}
          onChange={(_, newValue) => {
            if (
              existingInvoiceRows?.map((t) => t?.productId)?.includes(newValue)
            ) {
              alert("نام کالا تکراری است");
              return;
            }
            setProductId(newValue || "");
            const product = products?.find((p) => p.id === newValue);
            setPrice(
              FormatNumber(
                (invoiceType == "BUY"
                  ? product?.buyPrice
                  : product?.sellPrice) || "",
              ),
            );
          }}
          renderInput={(params) => (
            <TextField {...params} label="نام محصول" className="min-w-sm" />
          )}
          onKeyDown={(e: KeyboardEvent<HTMLDivElement>) => {
            if (e.key === "Enter" && open) {
              e.preventDefault();
              return;
            }
            pressEnterBehavior(e, type);
          }}
        />
      </Tooltip>

      <PopupWindow route="products" tag="products" title="محصولات" />

      {/* Price input */}
      <TextField
        value={price}
        onChange={(e) => {
          setPrice(FormatNumber(e.currentTarget.value));
          setIsRowEditing(true);
        }}
        label="قیمت به ریال"
        size="small"
        onKeyDown={(e) => pressEnterBehavior(e, type)}
      />

      {/* Count input */}
      <TextField
        className="max-w-16"
        value={count}
        onChange={(e) => {
          const product = products?.find((p) => p.id == productId);
          if (
            invoiceType == "SELL" &&
            Number(e.currentTarget.value.replaceAll(",", "")) >
              Number(product?.currentCount?.replaceAll(",", ""))
          ) {
            alert("بیشتر از موجودی");
            return;
          }
          setCount(FormatNumber(e.currentTarget.value));
          setIsRowEditing(true);
        }}
        label="تعداد"
        size="small"
        onKeyDown={(e) => e.key == "Enter" && pressEnterBehavior(e, type)}
      />

      {/* Price × Count */}
      <TextField
        value={PriceCount(count, price)}
        label="فی * تعداد"
        size="small"
        disabled
      />

      {/* Percent Discount */}
      <TextField
        className="max-w-16"
        value={percentDiscount}
        onChange={(e) => {
          setIsRowEditing(true);
          const percent = Number(e.currentTarget.value.replaceAll(",", ""));
          if (percent > 99) return;

          const base = getBasePrice();
          const discountValue = (base * percent) / 100;
          setPercentDiscount(percent.toString());
          setDiscount(FormatNumber(discountValue.toString()));
        }}
        label="%"
        size="small"
        onKeyDown={(e) => pressEnterBehavior(e, type)}
      />

      {/* Discount amount */}
      <TextField
        value={discount}
        onChange={(e) => {
          setIsRowEditing(true);
          const newValue = FormatNumber(e.currentTarget.value);
          const numericValue = Number(newValue.replaceAll(",", ""));
          const base = getBasePrice();

          if (numericValue > base) return;

          const percent = base === 0 ? 0 : (numericValue / base) * 100;

          setDiscount(newValue);
          setPercentDiscount(percent.toFixed(2));
        }}
        label="تخفیف"
        size="small"
        onKeyDown={(e) => {
          pressEnterBehavior(e, type);
          pressTabBehavior(e, type);
        }}
      />

      {/* Final total after discount */}
      <TextField
        value={Total(discount, PriceCount(count, price)) || ""}
        label="کل با تخفیف"
        size="small"
        disabled
      />
    </Box>
  );
};
