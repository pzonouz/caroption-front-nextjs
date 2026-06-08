import { ExportToExcel } from "@/app/utils";
import { Box, Button } from "@mui/material";

export const ReportHelperButton = ({
  rows,
  className = "",
}: {
  rows: any[];
  className?: string;
}) => (
  <Box className={`flex flex-row gap-4 ${className}`}>
    <Button
      variant="contained"
      onClick={(e) => {
        e.preventDefault();
        window.print();
      }}
      className="print:hidden"
      color="primary"
    >
      نسخه چاپی
    </Button>
    <Button
      variant="contained"
      color="success"
      className="print:hidden"
      onClick={() => ExportToExcel(rows)}
    >
      خروجی اکسل
    </Button>
  </Box>
);
