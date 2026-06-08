import { api, useGetAccountsQuery, useGetPersonsQuery } from "@/app/lib/api";
import { useAppDispatch } from "@/app/lib/hooks";
import {
  PersonActivitiesDetailType,
  personType,
  voucherItemType,
} from "@/app/schemas";
import { FormatNumber } from "@/app/utils";
import { Autocomplete, Box, Button, TextField } from "@mui/material";
import { KeyboardEvent, useEffect, useMemo, useState } from "react";
import AddIcon from "@mui/icons-material/Add";
import RefreshIcon from "@mui/icons-material/Refresh";
import clsx from "clsx";
import {
  addNewVoucherRow,
  updateVoucherRows,
  setVoucherRows,
} from "@/app/lib/features/vouchers";

export const VoucherRow = ({
  row,
  type,
}: {
  row?: voucherItemType;
  type: "EDIT" | "CREATE";
}) => {
  const dispatch = useAppDispatch();

  const dispatchUpdateVoucherRows = (input: voucherItemType) =>
    dispatch(updateVoucherRows(input));

  const dispatchAddNewVoucherRow = (input: voucherItemType) =>
    dispatch(addNewVoucherRow(input));
  const dispatchSetVoucherRows = (input: voucherItemType[]) =>
    dispatch(setVoucherRows(input));
  const { data: persons } = useGetPersonsQuery("");
  const { data: accounts } = useGetAccountsQuery("");

  const [open, setOpen] = useState(false);
  const [accountId, setAccountId] = useState(row?.accountId || "");
  const [personId, setPersonId] = useState(row?.personId || "");
  const [debit, setDebit] = useState(FormatNumber(row?.debit ?? ""));
  const [credit, setCredit] = useState(FormatNumber(row?.credit ?? ""));
  const [description, setDescription] = useState(row?.description || "");
  const [isRowEditing, setIsRowEditing] = useState(false);

  const mixedOptions = useMemo(
    () => [
      ...(accounts?.rows?.map((a) => ({
        id: a.id,
        label: `${a.name}---${a.code}`,
        type: "account",
      })) ?? []),
      ...(persons?.rows?.map((p: personType) => ({
        id: p.id,
        label: `${p.name} ${p.firstName}  ${p.phoneNumber}`,
        type: "person",
      })) ?? []),
    ],
    [persons, accounts],
  );

  useEffect(() => {
    if (row) {
      if (row.accountId) setAccountId(row.accountId);
      if (row.personId) setPersonId(row.personId);
      if (row.credit) setCredit(FormatNumber(row.credit));
      if (row.debit) setDebit(FormatNumber(row.debit));
      if (row.description) setDescription(row.description);
    }
  }, [row]);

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
      if (type === "CREATE") {
        dispatchAddNewVoucherRow({
          accountId: accountId,
          personId: personId,
          description: description,
          debit: debit,
          credit: credit,
        });
        getFocus();
        setCredit("0");
        setCredit("0");
        setPersonId("");
        setAccountId("");
      } else {
        dispatchUpdateVoucherRows({
          accountId: accountId,
          personId: personId,
          description: description,
          debit: debit,
          credit: credit,
        });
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
      if (type === "CREATE") {
        dispatchAddNewVoucherRow({
          accountId: accountId,
          personId: personId,
          description: description,
          debit: debit,
          credit: credit,
        });
        getFocus();
        setCredit("0");
        setDebit("0");
        setPersonId("");
        setAccountId("");
      } else {
        dispatchUpdateVoucherRows({
          accountId: accountId,
          personId: personId,
          description: description,
          debit: debit,
          credit: credit,
        });
      }
    }
    setIsRowEditing(false);
  }

  // ---------------------------------------------------------------------------

  // const getTooltipTitle = () => {
  //   const product = products?.rows?.find((p) => p.id == productId);
  //   return (
  //     <Box className="">
  //       <Box className="flex flex-row gap-1 items-center">
  //         <Box>قیمت خرید:</Box>
  //         <Box>{FormatNumber(product?.price || "")}</Box>
  //       </Box>
  //       <Box className="flex flex-row gap-1 items-center">
  //         <Box>تعداد:</Box>
  //         <Box>{product?.currentCount}</Box>
  //       </Box>
  //     </Box>
  //   );
  // };
  return (
    <Box
      className={`flex gap-2 p-2 w-full ${clsx({ "bg-violet-300": isRowEditing })}`}
    >
      <Autocomplete
        disabled={type === "EDIT"}
        size="small"
        open={open}
        onOpen={() => setOpen(true)}
        onClose={() => setOpen(false)}
        options={mixedOptions}
        getOptionLabel={(item) => item?.label}
        value={
          mixedOptions.find((o) => o.id === accountId || o.id === personId) ||
          null
        }
        onChange={(_, newValue) => {
          if (!newValue) return;

          if (newValue.type === "account") {
            setAccountId(newValue?.id || "");
            setPersonId("");
          }

          if (newValue.type === "person") {
            setPersonId(newValue?.id || "");
            setAccountId("");
          }
        }}
        renderInput={(params) => (
          <TextField {...params} label="نام سرفصل" className="min-w-sm" />
        )}
        onKeyDown={(e: KeyboardEvent<HTMLDivElement>) => {
          if (e.key === "Enter" && open) {
            e.preventDefault();
            return;
          }
          pressEnterBehavior(e, type);
        }}
      />

      <>
        <Button
          variant="contained"
          onClick={() => dispatch(api.util.invalidateTags(["products"]))}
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
              `${process.env.NEXT_PUBLIC_BASE_URL}admin/accounts`,
              "محصولات",
              `width=${width},height=${height},top=${top},left=${left},resizable=yes,scrollbars=yes`,
            );
          }}
        >
          <AddIcon />
        </Button>
      </>
      <TextField
        value={credit}
        onChange={(e) => {
          setIsRowEditing(true);
          setCredit(FormatNumber(e?.currentTarget?.value));
        }}
        label="بستانکاری"
        size="small"
        onKeyDown={(e) => {
          pressEnterBehavior(e, type);
        }}
        fullWidth
      />
      <TextField
        value={debit}
        onChange={(e) => {
          setIsRowEditing(true);
          setDebit(FormatNumber(e?.currentTarget?.value));
        }}
        label="بدهکاری"
        size="small"
        onKeyDown={(e) => {
          pressEnterBehavior(e, type);
          pressTabBehavior(e, type);
        }}
        fullWidth
      />
      <TextField
        value={description}
        onChange={(e) => {
          setIsRowEditing(true);
          setDescription(e?.currentTarget?.value);
        }}
        label="توضیحات سطر"
        size="small"
        onKeyDown={(e) => {
          pressEnterBehavior(e, type);
          pressTabBehavior(e, type);
        }}
        fullWidth
      />
    </Box>
  );
};
