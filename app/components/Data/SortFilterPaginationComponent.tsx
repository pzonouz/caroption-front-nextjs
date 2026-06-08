import { FilterOperand, SortDirection } from "@/app/schemas";
import {
  Box,
  MenuItem,
  NativeSelect,
  TextField,
  Typography,
} from "@mui/material";
import { Dispatch, SetStateAction, useEffect, useState } from "react";
import { Sort } from "./Sort";
import { Filter } from "./Filter";
import { PaginationComponent } from "./PaginationComponent";

const SortFilterPaginationComponent = <T extends { name: string }>({
  setQuery,
  count,
  fieldMap,
}: {
  setQuery: Dispatch<SetStateAction<string>>;
  count: number;
  fieldMap: Record<string, { name: string; isBoolean?: boolean }>;
}) => {
  const [sort, setSort] = useState<{
    field: keyof T;
    direction: SortDirection;
  }>({ field: "name", direction: "ASC" });

  const [filters, setFilters] = useState<
    {
      field: keyof T;
      operand: FilterOperand;
      condition: string;
    }[]
  >([]);

  const [page, setPage] = useState<number>(1);
  const [perPage, setPerPage] = useState<number>(10);

  useEffect(() => {
    let query =
      "?sort=" +
      sort?.field?.toString() +
      "&sort_direction=" +
      sort?.direction +
      "&count_in_page=" +
      perPage +
      "&offset=" +
      (page - 1) * perPage;
    filters.map((f) => {
      query +=
        "&" +
        "filter=" +
        f.field?.toString() +
        "&" +
        "filter_operand=" +
        f.operand +
        "&" +
        "filter_condition=" +
        String(f.condition)?.replaceAll(",", "");
    });
    setQuery(query);
  }, [sort, filters, perPage, page]);
  return (
    <Box className="border-2 border-solid border-slate-600 rounded-lg my-2 print:hidden">
      <Box>
        <Box className="p-2">
          <Sort<T> fieldsMap={fieldMap} sort={sort} setSort={setSort} />
          <Filter<T>
            fieldsMap={fieldMap}
            filters={filters}
            setFilters={setFilters}
          />
        </Box>
      </Box>
      <Box className="flex flex-row items-center gap-4 p-2">
        <Typography>تعداد در صفحه</Typography>
        <TextField
          size="small"
          variant="standard"
          select
          value={perPage}
          onChange={(e) => {
            setPerPage(+e.target.value);
          }}
        >
          <MenuItem value={10}>10</MenuItem>
          <MenuItem value={20}>20 </MenuItem>
          <MenuItem value={30}>30 </MenuItem>
          <MenuItem value={40}>40 </MenuItem>
          <MenuItem value={50}>50 </MenuItem>
          <MenuItem value={100}>100</MenuItem>
          <MenuItem value={200}>200</MenuItem>
          <MenuItem value={400}>400</MenuItem>
          <MenuItem value={800}>800</MenuItem>
        </TextField>
      </Box>
      <Box className="flex flex-row items-center gap-6 px-6">
        {(page - 1) * perPage + 1}
        <Typography>تا</Typography>
        {page * perPage > count ? count : page * perPage}
        <Typography>از</Typography>
        <Typography>{count}</Typography>
      </Box>
      <PaginationComponent
        allCount={count}
        perPage={perPage}
        page={page}
        setPage={setPage}
      />
    </Box>
  );
};
export { SortFilterPaginationComponent };
