import {
  Box,
  Paper,
  Table,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import clsx from "clsx";
import { ReactNode } from "react";
import { ReportHelperButton } from "../shared/ReportHelperButtons";

export const ReportTable = ({
  data,
  tableMap,
  topDescription,
}: {
  data: any[];
  tableMap: object;
  topDescription: ReactNode;
}) => {
  const entities = Object.entries(tableMap);
  return (
    <Box className="p-2">
      <Box className="flex items-center justify-center">
        <ReportHelperButton rows={data} />
      </Box>
      {topDescription}
      <Box className="w-full mt-2">
        <table className="w-full border">
          <thead className="w-full border-b">
            <tr className="flex flex-row items-center">
              <th className="w-10 text-center border-l">ردیف</th>
              {entities?.map((entity) => {
                return (
                  <th
                    key={entity?.[0]}
                    style={{ minWidth: `${entity?.[1]?.width}rem` }}
                    className={clsx(
                      entity[1].name == "description" && "flex-1",
                      "text-center",
                      "border-l last:border-l-0",
                    )}
                  >
                    {entity?.[0]}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {data?.map((item, index) => (
              <tr
                key={index}
                className="flex flex-row items-center justify-around border-b last:border-b-0"
              >
                <td className="w-10 text-center border-l">{index + 1}</td>
                {entities?.map((entity) => {
                  return (
                    <td
                      key={entity?.[1]?.name}
                      className={clsx(
                        entity[1].name == "description" && "flex-1",
                        "text-center border-l last:border-l-0",
                      )}
                      style={{ minWidth: `${entity?.[1]?.width}rem` }}
                    >
                      {entity?.[1]?.transferFunction
                        ? entity?.[1]?.transferFunction(item[entity?.[1]?.name])
                        : item[entity?.[1]?.name]}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </Box>
    </Box>
  );
};
