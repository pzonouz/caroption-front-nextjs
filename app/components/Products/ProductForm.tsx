import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import {
  imageType,
  productParameterValueType,
  productSchema,
  productType,
} from "@/app/schemas";
import {
  api,
  useCreateProductMutation,
  useEditProductMutation,
  useGetBrandsQuery,
  useGetCategoriesQuery,
  useGetParametersByCategoryQuery,
} from "@/app/lib/api";
import { translateErrors } from "@/app/lib/errorProcess";

import {
  Autocomplete,
  Box,
  Button,
  FormControlLabel,
  IconButton,
  MenuItem,
  NativeSelect,
  Switch,
  TextField,
  Typography,
} from "@mui/material";
import { useAppDispatch } from "@/app/lib/hooks";
import { setModalOpen } from "@/app/lib/features/modals";
import AddToPhotosIcon from "@mui/icons-material/AddToPhotos";
import { ImageHandlerComponent } from "../Image/ImageHandlerComponent";
import { ImageShow } from "../Image/ImageShow";
import {
  FormatNumber,
  NormalizeForBack,
  NormalizeForFront,
  Slugify,
} from "@/app/utils";
import { useSnackbarOpen } from "@/app/lib/CustomHooks/useSnackbarOpen";
import RefreshIcon from "@mui/icons-material/Refresh";
import AddIcon from "@mui/icons-material/Add";
import { PopupWindow } from "../Data/PopupWindow";

const ProductForm = ({
  product,
  avvalDoreh,
}: {
  product?: productType;
  avvalDoreh?: boolean;
}) => {
  const {
    handleSubmit,
    control,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<productType>({
    resolver: zodResolver(productSchema),
    values: NormalizeForFront(
      product,
      ["productParameterValues", "parameters"],
      ["isService", "show", "generatable"],
    ) ?? {
      name: "",
      description: "",
      info: "",
      buyPrice: "0",
      sellPrice: "0",
      count: "0",
      categoryId: "",
      brandId: "",
      slug: "",
      imageUrl: "",
      position: "",
      code: "",
      show: false,
      productParameterValues: [],
      parameters: [],
      isService: false,
    },
  });

  const { data: parameters } = useGetParametersByCategoryQuery(
    watch("categoryId"),
    {
      skip: !Boolean(watch("categoryId")),
    },
  );
  useEffect(() => {
    if (product)
      reset(
        NormalizeForFront(
          product,
          ["productParameterValues", "parameters"],
          ["isService", "show", "generatable"],
        ) ?? {
          name: "",
          description: "",
          info: "",
          buyPrice: "",
          sellPrice: "",
          count: "",
          categoryId: "",
          brandId: "",
          slug: "",
          imageUrl: "",
          position: "",
          code: "",
          show: false,
          productParameterValues: [],
          parameters: [],
        },
      );
  }, [product]);
  useEffect(() => {
    if (parameters && !product) {
      setValue("parameters", parameters);
      const productParameterValues: productParameterValueType[] = [];
      parameters?.map((p) => {
        if (p.type == "SL") {
          productParameterValues.push({
            parameterId: p.id,
            selectableValue: p.selectables?.[0],
          });
        }
        if (p.type == "BL") {
          productParameterValues.push({
            parameterId: p.id,
            boolValue: true,
          });
        }
        if (p.type == "TX") {
          productParameterValues.push({
            parameterId: p.id,
            textValue: "",
          });
        }
      });
      setValue("productParameterValues", productParameterValues);
    }
  }, [parameters, product]);
  const imageId = watch("imageId");
  const imageUrl = watch("imageUrl");
  const image: imageType | null = imageId
    ? { id: imageId, name: "", imageUrl: imageUrl ?? "" }
    : null;

  const dispatch = useAppDispatch();
  const [open, setOpen] = useState(false);

  const [createProduct, { isLoading }] = useCreateProductMutation();
  const [editProduct] = useEditProductMutation();

  const { data: categories } = useGetCategoriesQuery("");
  const { data: brands } = useGetBrandsQuery("");

  const snackbarOpen = useSnackbarOpen();
  const productHandler = (data: productType) => {
    data = NormalizeForBack(data, ["isService", "show"]);
    if (product) {
      editProduct({ id: product.id, ...data })
        .unwrap()
        .then(() => {
          snackbarOpen({ status: "success" });
          dispatch(setModalOpen(false));
        })
        .catch((err) => {
          snackbarOpen({ status: "error", message: translateErrors(err) });
        });
    } else {
      createProduct(data)
        .unwrap()
        .then(() => {
          snackbarOpen({ status: "success" });
          reset({
            name: "",
            description: "",
            categoryId: "",
            brandId: "",
            info: "",
            position: "",
            buyPrice: "",
            sellPrice: "",
            count: "",
            isService: false,
            show: false,
            code: "",
            imageId: null,
            productParameterValues: [],
            parameters: [],
          });
        })
        .catch((err) => {
          snackbarOpen({ status: "error", message: translateErrors(err) });
        });
    }
  };
  useEffect(() => {
    console.log(errors);
  }, [errors]);

  return (
    <Box
      className="flex flex-col gap-2 w-full"
      component="form"
      onSubmit={handleSubmit(productHandler)}
    >
      <Box className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2 w-full">
        <Controller
          name="name"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              label="نام"
              error={!!errors?.name}
              helperText={errors?.name?.message}
              size="small"
              onChange={(e) => {
                field.onChange(e.target?.value);
                setValue("slug", Slugify(e.target?.value));
              }}
            />
          )}
        />

        <Controller
          name="slug"
          control={control}
          render={({ field }) => (
            <TextField {...field} label="شناسه" size="small" />
          )}
        />
        <Controller
          name="description"
          control={control}
          render={({ field }) => (
            <TextField {...field} label="توضیح" size="small" />
          )}
        />

        <Controller
          name="info"
          control={control}
          render={({ field }) => (
            <TextField {...field} label="توضیح کوتاه" size="small" />
          )}
        />
        <Controller
          name="position"
          control={control}
          render={({ field }) => (
            <TextField {...field} label="مکان" size="small" />
          )}
        />
        <Controller
          name="buyPrice"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              value={FormatNumber(field.value ?? "")}
              onChange={(e) => {
                const raw = e.target.value.replace(/,/g, "");
                field.onChange(raw);
              }}
              label="قیمت خرید به ریال"
              size="small"
              error={!!errors?.buyPrice}
              helperText={errors?.sellPrice?.message}
            />
          )}
        />
        <Controller
          name="sellPrice"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              value={FormatNumber(field.value ?? "")}
              onChange={(e) => {
                const raw = e.target.value.replace(/,/g, "");
                field.onChange(raw);
              }}
              label="قیمت فروش به ریال"
              size="small"
              error={!!errors?.sellPrice}
              helperText={errors?.sellPrice?.message}
            />
          )}
        />

        {avvalDoreh && (
          <Controller
            disabled={watch("isService")}
            name="count"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                value={field?.value ?? ""}
                onChange={(e) => {
                  const raw = e.target.value.replace(/,/g, "");
                  field.onChange(raw);
                }}
                label="تعداد اول دوره"
                size="small"
                error={!!errors?.count}
                helperText={errors?.count?.message}
              />
            )}
          />
        )}
        <Controller
          name="code"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              value={FormatNumber(field.value ?? "")}
              onChange={(e) => {
                field.onChange(e?.currentTarget?.value);
              }}
              label="کد"
              size="small"
            />
          )}
        />

        {/* ⭐ Generic Image Handler */}
        <ImageHandlerComponent<productType>
          open={open}
          setOpen={setOpen}
          image={image}
          setImage={(img) => {
            setValue("imageId", img?.id ?? null);
            setValue("imageUrl", img?.imageUrl ?? "");
          }}
          setValue={setValue}
          field="imageId"
        />

        <Controller
          name="show"
          control={control}
          render={({ field }) => (
            <FormControlLabel
              control={
                <Switch
                  checked={!!field.value}
                  onChange={(e) => field.onChange(Boolean(e.target.checked))}
                />
              }
              label="نمایش"
            />
          )}
        />
        <Controller
          name="isService"
          control={control}
          render={({ field }) => (
            <FormControlLabel
              control={
                <Switch
                  checked={!!field.value}
                  onChange={(e) => field.onChange(Boolean(e.target.checked))}
                />
              }
              label="خدمات"
            />
          )}
        />
      </Box>
      <Box className="flex gap-1 w-full justify-between col-span-2">
        <Controller
          name="categoryId"
          control={control}
          render={({ field }) => (
            <Autocomplete
              className="flex-1"
              size="small"
              options={categories?.rows ?? []}
              getOptionLabel={(item) => item?.name ?? ""}
              value={
                categories?.rows?.find((c) => c.id === field.value) ?? null
              }
              onChange={(_, value) => field.onChange(value?.id ?? null)}
              renderInput={(params) => (
                <TextField
                  {...params}
                  label="دسته بندی"
                  helperText={errors?.categoryId && "دسته بندی را وارد کنید"}
                  error={!!errors?.categoryId}
                />
              )}
            />
          )}
        />
        <PopupWindow route="categories" title="دسته بندی" tag="categories" />
      </Box>

      <Box className="flex gap-1 w-full justify-between col-span-2">
        <Controller
          name="brandId"
          control={control}
          render={({ field }) => (
            <Autocomplete
              className="flex-1"
              size="small"
              options={brands?.rows ?? []}
              getOptionLabel={(item) => item?.name ?? ""}
              value={brands?.rows?.find((c) => c.id === field.value) ?? null}
              onChange={(_, value) => field.onChange(value?.id ?? null)}
              renderInput={(params) => (
                <TextField
                  {...params}
                  label="برند"
                  helperText={errors?.brandId && "برند را وارد کنید"}
                  error={!!errors?.brandId}
                />
              )}
            />
          )}
        />
        {!product && (
          <Box className="flex gap-1">
            <Button
              variant="contained"
              onClick={() => dispatch(api.util.invalidateTags(["brands"]))}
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
                  `${process.env.NEXT_PUBLIC_BASE_URL}admin/brands`,
                  "محصولات",
                  `width=${width},height=${height},top=${top},left=${left},resizable=yes,scrollbars=yes`,
                );
              }}
            >
              <AddIcon />
            </Button>
          </Box>
        )}
      </Box>

      <IconButton className="w-20" onClick={() => setOpen(true)}>
        <AddToPhotosIcon />
      </IconButton>

      <ImageShow image={image} />
      <Box className="grid grid-cols-1 sm:grid-col-2 md:grid-cols-3 grid-flow-row gap-8">
        {parameters?.map((item) => {
          if (item?.type == "SL") {
            return (
              <Box
                key={item?.id}
                className="flex items-center justify-between border-2 border-solid p-2 rounded-md border-slate-300"
              >
                <Typography>{item?.name}</Typography>
                <TextField
                  select
                  size="small"
                  value={
                    watch("productParameterValues")?.find(
                      (i) => i.parameterId == item.id,
                    )?.selectableValue ??
                    item?.selectables?.[0] ??
                    ""
                  }
                  onChange={(e) => {
                    setValue("productParameterValues", [
                      ...watch("productParameterValues").filter(
                        (p) => p.parameterId != item.id,
                      ),
                      {
                        parameterId: item?.id,
                        selectableValue: e.target?.value,
                      },
                    ]);
                  }}
                >
                  {item?.selectables?.map((o) => (
                    <MenuItem key={o} value={o}>
                      {o}
                    </MenuItem>
                  ))}
                </TextField>
              </Box>
            );
          }
          if (item?.type == "BL") {
            return (
              <Box
                key={item?.id}
                className="flex items-center item-center justify-between p-2 border-2 border-solid border-slate-300 rounded-md"
              >
                <Typography>{item?.name}</Typography>
                <Switch
                  checked={
                    watch("productParameterValues")?.find(
                      (i) => i.parameterId == item.id,
                    )?.boolValue ?? true
                  }
                  onChange={(e) => {
                    setValue("productParameterValues", [
                      ...watch("productParameterValues").filter(
                        (p) => p.parameterId != item.id,
                      ),
                      {
                        parameterId: item?.id,
                        boolValue: Boolean(e.target.checked),
                      },
                    ]);
                  }}
                />
              </Box>
            );
          }
          if (item?.type == "TX") {
            return (
              <Box
                key={item?.id}
                className="flex items-center item-center justify-between p-2 border-2 border-solid border-slate-300 rounded-md"
              >
                <Typography>{item?.name}</Typography>
                <TextField />
              </Box>
            );
          }
        })}
      </Box>
      <Button
        loading={isLoading}
        type="submit"
        variant="contained"
        className="w-full"
      >
        ثبت
      </Button>
    </Box>
  );
};

export { ProductForm };
