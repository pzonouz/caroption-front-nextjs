"use client";
import {
  api,
  useGetCategoriesQuery,
  useGetParentCategoriesQuery,
} from "@/app/lib/api";
import {
  setSnackbarMessage,
  setSnackbarOpen,
  setSnackbarSeverity,
} from "@/app/lib/features/snackbar";
import { useAppDispatch } from "@/app/lib/hooks";
import { categoryType } from "@/app/schemas";
import {
  Autocomplete,
  Box,
  Button,
  Checkbox,
  CircularProgress,
  TextField,
} from "@mui/material";
import { useEffect, useState } from "react";

export const RaiseProductsSellPriceByPercentageAndCategories = () => {
  const { data: categoriesFetched, isFetching } = useGetParentCategoriesQuery();
  const [categories, setCategories] = useState<categoryType[]>([]);
  const [percentage, setPercentage] = useState<string>("");

  useEffect(() => {
    if (!categoriesFetched) return;
  }, [categoriesFetched]);

  const dispatch = useAppDispatch();
  return (
    <Box className="flex items-center justify-center">
      {isFetching ? (
        <CircularProgress className="mt-12" />
      ) : (
        <Box>
          <Box id="categories" className="grid grid-cols-4 gap-4">
            {categoriesFetched?.map((c) => (
              <Box
                key={c?.id}
                className="flex flex-row items-center gap-2 w-full border rounded-lg p-3"
              >
                <Box className="flex-1">{c?.name}</Box>
                <Checkbox
                  key={c?.name}
                  value={c?.id}
                  edge="start"
                  checked={(categories ?? [])?.includes(c)}
                  onChange={(e) => {
                    if (!e.currentTarget?.checked) {
                      setCategories((prev) =>
                        prev?.filter((cat) => cat?.id != c?.id),
                      );
                    } else {
                      setCategories((prev) => [
                        ...prev,
                        categoriesFetched?.find((cat) => cat?.id == c?.id),
                      ]);
                    }
                  }}
                  tabIndex={-1}
                  disableRipple
                  slotProps={{ input: { "aria-labelledby": c?.name } }}
                />
              </Box>
            ))}
          </Box>
          <Box className="flex flex-row items-center gap-2 mt-5 max-w-3xl min-w-md">
            <TextField
              className="min-w-md"
              label="درصد افزایش"
              size="small"
              value={percentage}
              onChange={(e) => {
                const value = e.currentTarget?.value?.replace(/\D/g, "");
                if (Number(value) > 100) return;
                setPercentage(value);
              }}
            />
            <Button
              variant="contained"
              className="min-w-sm"
              onClick={() => {
                fetch(
                  `${process.env.NEXT_PUBLIC_BACKEND_URL}/raise_price_by_percent_with_categories`,
                  {
                    method: "POST",
                    body: JSON.stringify({
                      categoryIds: categories?.map((cat) => cat?.id),
                      percentage: (Number(percentage) / 100).toString(),
                    }),
                  },
                )
                  .then((res) => {
                    if (res?.ok) {
                      dispatch(setSnackbarMessage("با موفقیت انجام شد"));
                      dispatch(setSnackbarSeverity("success"));
                      dispatch(setSnackbarOpen(true));
                      dispatch(api.util.invalidateTags(["products"]));
                    } else {
                      res.text().then((res) => {
                        dispatch(setSnackbarMessage(res));
                        dispatch(setSnackbarSeverity("error"));
                        dispatch(setSnackbarOpen(true));
                      });
                    }
                  })
                  .catch((err) => {});
              }}
            >
              اعمال
            </Button>
          </Box>
        </Box>
      )}
    </Box>
  );
};
