import {
  Box,
  Button,
  IconButton,
  MenuItem,
  Switch,
  TextField,
} from "@mui/material";
import React, { useState } from "react";
import { FilterOperand } from "@/app/schemas";
import Delete from "@mui/icons-material/Delete";
import {
  ConditionToEnglish,
  ConditionToPersian,
  FormatNumbersInsideText,
  OperandToPesian,
  ToEnglishDigits,
} from "@/app/utils";
import { DatePicker } from "@mui/x-date-pickers";

export const Filter = <T extends { name: string }>({
  fieldsMap,
  filters,
  setFilters,
}: {
  fieldsMap: T;
  filters:
    | { field: keyof T; operand: FilterOperand; condition: string }[]
    | undefined;
  setFilters: React.Dispatch<
    React.SetStateAction<
      { field: keyof T; operand: FilterOperand; condition: string }[]
    >
  >;
}) => {
  const [field, setField] = useState("");
  const [operand, setOperand] = useState<FilterOperand>("contains");
  const [condition, setCondition] = useState("");
  const nonBooleanFields = Object.entries(fieldsMap).filter(
    ([_key, value]) => !value?.isBoolean,
  );
  const isNotDateField = field ? !fieldsMap[field as keyof T]?.isDate : true;
  const isNotNumberField = field
    ? !fieldsMap[field as keyof T]?.isNumber
    : true;
  return (
    <Box className="">
      <Box className="flex flex-row items-center px-2 gap-2">
        <TextField
          variant="standard"
          select
          value={field}
          onChange={(e) => {
            const f = e.target.value;
            setField(f);

            if (fieldsMap[f]?.isDate) {
              setCondition(new Date().toISOString());
            } else {
              setCondition("");
            }
          }}
        >
          {nonBooleanFields.map(([key, value]) => (
            <MenuItem key={key} value={key}>
              {value.name}
            </MenuItem>
          ))}
        </TextField>
        <TextField
          select
          variant="standard"
          value={operand}
          onChange={(e) => {
            setOperand(e.target.value as FilterOperand);
          }}
        >
          {isNotDateField && isNotNumberField && (
            <MenuItem value="contains">شامل</MenuItem>
          )}

          {isNotDateField && isNotNumberField && (
            <MenuItem value="notcontains">به غیر از</MenuItem>
          )}
          <MenuItem value="=">مساوی</MenuItem>
          <MenuItem value="<">کوچکتراز </MenuItem>
          <MenuItem value="<=">کوچکترمساوی</MenuItem>
          <MenuItem value=">">بزرگتراز</MenuItem>
          <MenuItem value=">=">بزرگترمساوی</MenuItem>
        </TextField>
        {isNotDateField ? (
          <TextField
            value={condition}
            onChange={(e) =>
              setCondition(
                FormatNumbersInsideText(ToEnglishDigits(e.target.value)),
              )
            }
            variant="standard"
          />
        ) : (
          <DatePicker
            value={condition == "" ? new Date() : new Date(condition)}
            onChange={(newValue) => {
              setCondition(newValue ? newValue.toISOString() : "");
            }}
            slotProps={{ textField: { size: "small" } }}
          />
        )}
        <Button
          className="min-w-24"
          variant="contained"
          onClick={() => {
            if (
              filters?.find(
                (f) => f.condition == condition && f.operand == operand,
              )
            )
              return;
            setFilters((prev) => [
              ...prev,
              {
                field: field,
                operand: operand,
                condition: ConditionToEnglish(condition).toString() ?? "",
              },
            ]);
          }}
        >
          اضافه کردن
        </Button>
      </Box>
      {Object.entries(fieldsMap)
        ?.filter(([_key, value]) => value?.isBoolean)
        ?.map(([key, value]) => {
          return (
            <Box key={key} className="flex gap-2 items-center mt-2">
              <Box>{value?.name}</Box>
              <Switch
                onChange={(e) => {
                  if (e.currentTarget?.checked) {
                    setFilters((prev) => [
                      ...prev,
                      {
                        field: key,
                        operand: "=",
                        condition: e.currentTarget?.checked,
                      },
                    ]);
                  } else {
                    setFilters((prev) => prev?.filter((f) => f.field != key));
                  }
                }}
              />
            </Box>
          );
        })}
      <Box className="p-2">
        {filters?.map(
          (item) =>
            typeof item?.condition != "boolean" && (
              <Box
                key={`${item?.condition} + ${item?.operand?.toString()}`}
                className="flex flex-row items-center"
              >
                <Box>{`${fieldsMap[item?.field]?.name as string} ${OperandToPesian(item?.operand)} ${ConditionToPersian(item?.condition)}`}</Box>
                <IconButton
                  color="error"
                  onClick={() => {
                    setFilters(
                      filters?.filter(
                        (f) =>
                          f?.field.toString() + f?.operand + f?.condition !=
                          item?.field?.toString() +
                            item?.operand +
                            item?.condition,
                      ),
                    );
                  }}
                >
                  <Delete />
                </IconButton>
              </Box>
            ),
        )}
      </Box>
    </Box>
  );
};
