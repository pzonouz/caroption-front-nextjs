import {
  api,
  useGetProductsForAccountsQuery,
  useGetProductsQuery,
} from "@/app/lib/api";
import {
  setSnackbarMessage,
  setSnackbarOpen,
  setSnackbarSeverity,
} from "@/app/lib/features/snackbar";
import { useAppDispatch } from "@/app/lib/hooks";
import { productType } from "@/app/schemas";
import { FormatNumber, SnackbarOpen } from "@/app/utils";
import {
  Autocomplete,
  Box,
  Button,
  CircularProgress,
  TextField,
} from "@mui/material";
import { useEffect, useState } from "react";

export const AvvalDorehProductEdit = () => {
  const { data: products, isFetching } = useGetProductsForAccountsQuery(
    "?filter=is_service&filter_operand==&filter_condition=FALSE",
  );
  const [product, setProduct] = useState<productType | null>(null);
  const [count, setCount] = useState<string>("0");
  const [buyPrice, setBuyPrice] = useState<string>("0");
  const [loading, setLoading] = useState<boolean>(false);
  useEffect(() => {
    setCount(product?.count ?? "0");
    setBuyPrice(FormatNumber(product?.buyPrice ?? "0"));
  }, [product]);
  const dispatch = useAppDispatch();
  return (
    <Box>
      {isFetching ? (
        <CircularProgress className="fixed top-1/2 left-1/2" />
      ) : (
        <Box className="flex gap-2 w-full mt-4 p-4">
          <Autocomplete
            className="flex-1"
            value={product}
            onChange={(_e, newValue) => setProduct(newValue)}
            size="small"
            renderInput={(params) => {
              return <TextField {...params}></TextField>;
            }}
            options={products?.rows ?? []}
            getOptionLabel={(item: productType) => item?.name}
          ></Autocomplete>
          <TextField
            value={buyPrice}
            onChange={(e) =>
              setBuyPrice(FormatNumber(e?.currentTarget?.value) ?? "0")
            }
            className="min-w-40"
            size="small"
            label="قیمت خرید"
          ></TextField>
          <TextField
            value={count}
            onChange={(e) => setCount(e?.currentTarget?.value)}
            className="min-w-40"
            size="small"
            label="تعداد اول دوره"
          ></TextField>
          <Button
            disabled={!product || !buyPrice || !count}
            loading={loading}
            variant="contained"
            className="min-w-24"
            onClick={() => {
              setLoading(true);
              fetch(
                `${process.env.NEXT_PUBLIC_BACKEND_URL}/avval_doreh_edit/product/${product?.id}`,
                {
                  method: "POST",
                  body: JSON.stringify({
                    count: count,
                    buyPrice: buyPrice,
                  }),
                },
              )
                .then((res) => {
                  if (res.ok) {
                    dispatch(setSnackbarMessage("با موفقیت انجام شد"));
                    dispatch(setSnackbarSeverity("success"));
                    dispatch(setSnackbarOpen(true));
                    setLoading(false);
                    dispatch(api.util.invalidateTags(["vouchers"]));
                    dispatch(api.util.invalidateTags(["products"]));
                  } else {
                    res?.text().then((res) => {
                      dispatch(setSnackbarMessage(res));
                      dispatch(setSnackbarSeverity("error"));
                      dispatch(setSnackbarOpen(true));
                      setLoading(false);
                    });
                  }
                })
                .catch((err) => {
                  setLoading(false);
                  SnackbarOpen({
                    status: "error",
                    message: err?.message,
                  });
                });
            }}
          >
            ثبت
          </Button>
        </Box>
      )}
    </Box>
  );
};
