import { Box, Button, CircularProgress } from "@mui/material";
import { ColDef, SimpleDataGridProps } from "@/app/schemas";
import { useEffect, useState } from "react";
import List from "@mui/material/List";
import ListItemIcon from "@mui/material/ListItemIcon";
import Checkbox from "@mui/material/Checkbox";
import ListItemText from "@mui/material/ListItemText";
import ListItemButton from "@mui/material/ListItemButton";
import { ExportToExcel } from "@/app/utils";
import { ReportHelperButton } from "../shared/ReportHelperButtons";

const SimpleDataGrid = ({ columns, rows, isLoading }: SimpleDataGridProps) => {
  const [checkedColumns, setCheckedColumns] = useState(
    columns?.filter((c) => c.checked),
  );
  const [allSelected, setAllSelected] = useState<boolean>(false);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const handleToggle = (value: ColDef) => {
    setCheckedColumns((prev) =>
      prev.find((i) => i.field === value.field)
        ? prev.filter((v) => v.field !== value.field)
        : [...prev, value],
    );
  };

  const [widthSum, setWidthSum] = useState(
    columns.reduce((acc, col) => acc + col.width, 0),
  );

  useEffect(() => {
    setWidthSum(checkedColumns.reduce((acc, col) => acc + col.width, 0));
  }, [checkedColumns]);

  const sortedColumns = [...checkedColumns].sort((a, b) => a.order - b.order);

  return (
    <Box className="pb-5 print:pt-6">
      <ReportHelperButton rows={rows} />
      {/* Column selector */}
      <List className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 items-center print:hidden">
        {columns.map((item) => {
          const labelId = `checkbox-list-label-${item.field}`;

          return (
            <Box key={item.field}>
              <ListItemButton onClick={() => handleToggle(item)}>
                <ListItemIcon>
                  <Checkbox
                    edge="start"
                    checked={
                      !!checkedColumns.find((i) => i.field === item.field)
                    }
                    tabIndex={-1}
                    disableRipple
                    slotProps={{ input: { "aria-labelledby": labelId } }}
                  />
                </ListItemIcon>

                <ListItemText id={labelId} primary={item.headerName} />
              </ListItemButton>
            </Box>
          );
        })}
      </List>

      {/* Header */}
      <Box
        sx={{
          width: widthSum + 40,
          "@media print": {
            width: widthSum,
          },
        }}
        id="header"
        className="flex flex-row items-stretch print:border print:border-b-0 print:border-r-0 print:border-black"
      >
        <Checkbox
          checked={allSelected}
          onChange={(e) => {
            const checked = e.currentTarget.checked;
            setAllSelected(checked);
            setSelectedIds(checked ? rows?.map((i) => i.id) : []);
          }}
          className="bg-[#475569] rounded-none text-white print:hidden"
        />
        {sortedColumns.map((item) => (
          <Box
            sx={{ width: item?.width, minwidth: item?.width }}
            key={item.field}
            style={{ backgroundColor: "#475569", color: "#fff" }}
            className="py-2 print:py-0 text-center flex items-center justify-center print:border-r print:border-black print:last:border-l"
          >
            {item.headerName}
          </Box>
        ))}
      </Box>

      {/* Rows */}
      {isLoading ? (
        <Box className="h-36 grid place-items-center">
          <CircularProgress />
        </Box>
      ) : (
        rows?.map((row, rowIndex) => (
          <Box
            sx={{
              width: widthSum + 40,
              "@media print": {
                width: widthSum,
              },
            }}
            key={`${row["name"]}-${row["id"]}`}
            className="flex flex-row items-stretch even:bg-slate-200 print:border print:border-b-0 print:border-black last:print:border-b print:border-r-0"
          >
            <Checkbox
              checked={selectedIds.includes(row?.["id"])}
              onChange={(e) => {
                e.currentTarget.checked
                  ? setSelectedIds((prev) => [...prev, row["id"]])
                  : setSelectedIds((prev) =>
                      prev.filter((i) => i != row?.["id"]),
                    );
              }}
              className=" rounded-none text-black print:hidden"
            />
            {sortedColumns.map((col) => (
              <Box
                sx={{ width: col?.width, minWidth: col?.width }}
                key={col.field}
                className="p-2 print:py-0 text-center print:border-r print:border-black"
              >
                {col.renderCell
                  ? col.renderCell(row, rowIndex)
                  : col.transformFunction
                    ? col.transformFunction(row[col.field])
                    : row[col.field]}
              </Box>
            ))}
          </Box>
        ))
      )}
      {selectedIds.length > 0 && (
        <Button variant="contained" color="error">
          پاک کردن
        </Button>
      )}
    </Box>
  );
};

export { SimpleDataGrid };
