import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import {
  accountsType,
  accountType,
  banksType,
  bankType,
  brandsType,
  brandType,
  categoriesType,
  categoryType,
  checkBandsType,
  checkBandType,
  checksType,
  checkType,
  imageType,
  invoiceProductsGroupsType,
  invoiceProductsGroupType,
  invoicesType,
  invoiceType,
  parameterGroupsType,
  parameterGroupType,
  parametersType,
  parameterType,
  personsType,
  personType,
  productsType,
  productType,
  signinType,
  signupType,
  vouchersType,
  voucherType,
} from "../schemas";
import { CreateCrudApi } from "../utils";

// Define a service using a base URL and expected endpoints
export const api = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({
    baseUrl: `${process.env.NEXT_PUBLIC_BACKEND_URL}`,
    credentials: "include",
  }),

  tagTypes: [
    "categories",
    "products",
    "brands",
    "images",
    "parameterGroups",
    "parameters",
    "invoices",
    "persons",
    "accounts",
    "banks",
    "checks",
    "checkBands",
    "vouchers",
    "invoiceProductsGroup",
  ],
  endpoints: (builder) => ({
    getCategories: builder.query<categoriesType, string | null>({
      query: (query) => {
        if (query) return `categories${query}`;
        return `categories`;
      },
      providesTags: ["categories"],
    }),
    getParentCategories: builder.query<categoryType[], void>({
      query: () => `parent_categories`,
      providesTags: ["categories"],
    }),
    getParentCategoriesForAccounting: builder.query<categoryType[], void>({
      query: () => `parent_categories_for_accounting`,
      providesTags: ["categories"],
    }),
    getCategory: builder.query<categoryType, string>({
      query: (id: string) => `categories/${id}`,
      providesTags: (_r, _e, id) => [{ type: "categories", id }],
    }),
    createCategory: builder.mutation<void, Partial<categoryType>>({
      query: ({ ...post }) => ({
        url: `categories`,
        method: "POST",
        body: post,
      }),
      invalidatesTags: ["categories"],
    }),
    editCategory: builder.mutation<
      void,
      Partial<categoryType> & Pick<categoryType, "id">
    >({
      query: ({ id, ...patch }) => ({
        url: `categories/${id}`,
        method: "PATCH",
        body: patch,
      }),
      invalidatesTags: (_r, _e, { id }) => [
        "categories",
        { type: "categories", id: id ?? undefined },
      ],
    }),
    deleteCategory: builder.mutation<void, Pick<categoryType, "id">>({
      query: ({ id }) => ({
        url: `categories/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: (_r, _e, { id }) => [
        "categories",
        { type: "categories", id: id ?? undefined },
      ],
    }),
    getProducts: builder.query<productsType, string>({
      query: (query) => {
        if (query) return `products${query}`;
        return `products`;
      },
      providesTags: ["products"],
    }),
    getProductsForAccounts: builder.query<productsType, string>({
      query: (query) => {
        if (query) return `products_for_accounts${query}`;
        return `products_for_accounts`;
      },
      providesTags: ["products"],
    }),
    getProduct: builder.query<productType, string>({
      query: (id: string) => `products/${id}`,
      providesTags: (_r, _e, id) => [{ type: "products", id }],
    }),
    createProduct: builder.mutation<void, Partial<productType>>({
      query: ({ ...post }) => ({
        url: `products`,
        method: "POST",
        body: post,
      }),
      invalidatesTags: ["products"],
    }),
    editProduct: builder.mutation<
      void,
      Partial<productType> & Pick<productType, "id">
    >({
      query: ({ id, ...patch }) => ({
        url: `products/${id}`,
        method: "PATCH",
        body: patch,
      }),
      invalidatesTags: (_r, _e, { id }) => [
        "products",
        { type: "products", id: id ?? undefined },
      ],
    }),
    deleteProduct: builder.mutation<void, Pick<productType, "id">>({
      query: ({ id }) => ({
        url: `products/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: (_r, _e, { id }) => [
        "products",
        { type: "products", id: id ?? undefined },
      ],
    }),
    getBrands: builder.query<brandsType, string | null>({
      query: (query) => {
        if (query) return `brands${query}`;
        return `brands`;
      },
      providesTags: ["brands"],
    }),
    getBrand: builder.query<brandType, string>({
      query: (id: string) => `brands/${id}`,
      providesTags: (_r, _e, id) => [{ type: "brands", id }],
    }),
    createBrand: builder.mutation<void, Partial<brandType>>({
      query: ({ ...post }) => ({
        url: `brands`,
        method: "POST",
        body: post,
      }),
      invalidatesTags: ["brands"],
    }),
    editBrand: builder.mutation<
      void,
      Partial<brandType> & Pick<brandType, "id">
    >({
      query: ({ id, ...patch }) => ({
        url: `brands/${id}`,
        method: "PATCH",
        body: patch,
      }),
      invalidatesTags: (_r, _e, { id }) => [
        "brands",
        { type: "brands", id: id ?? undefined },
      ],
    }),
    deleteBrand: builder.mutation<void, Pick<brandType, "id">>({
      query: ({ id }) => ({
        url: `brands/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: (_r, _e, { id }) => [
        "brands",
        { type: "brands", id: id ?? undefined },
      ],
    }),

    getImages: builder.query<imageType[], void>({
      query: () => `images`,
      providesTags: ["images"],
    }),
    getImage: builder.query<imageType, string>({
      query: (id: string) => `images/${id}`,
      providesTags: (_r, _e, id) => [{ type: "images", id }], // Also fixed this providesTags to be consistent
    }),
    createImage: builder.mutation<void, Partial<imageType>>({
      query: ({ ...post }) => ({
        url: `images`,
        method: "POST",
        body: post,
      }),
      invalidatesTags: ["images"],
    }),
    editImage: builder.mutation<
      void,
      Partial<imageType> & Pick<imageType, "id">
    >({
      query: ({ id, ...patch }) => ({
        url: `images/${id}`,
        method: "PATCH",
        body: patch,
      }),
      invalidatesTags: (_r, _e, { id }) => [
        "images",
        { type: "images", id: id ?? undefined },
      ],
    }),
    deleteImage: builder.mutation<void, string>({
      query: (id) => ({
        url: `images/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: (_r, _e, id) => [
        "images",
        { type: "images", id: id ?? undefined },
      ],
    }),
    getParameterGroups: builder.query<parameterGroupsType, string>({
      query: (query) => {
        if (query) return `parameter-groups${query}`;
        return `parameter-groups`;
      },
      providesTags: ["parameterGroups"],
    }),
    getParameterGroup: builder.query<parameterGroupType, string>({
      query: (id: string) => `parameter-groups/${id}`,
      providesTags: (_r, _e, id) => [{ type: "parameterGroups", id }],
    }),
    createParameterGroup: builder.mutation<void, Partial<parameterGroupType>>({
      query: ({ ...post }) => ({
        url: `parameter-groups`,
        method: "POST",
        body: post,
      }),
      invalidatesTags: ["parameterGroups"],
    }),
    editParameterGroup: builder.mutation<
      void,
      Partial<parameterGroupType> & Pick<parameterGroupType, "id">
    >({
      query: ({ id, ...patch }) => ({
        url: `parameter-groups/${id}`,
        method: "PATCH",
        body: patch,
      }),
      invalidatesTags: (_r, _e, { id }) => [
        "parameterGroups",
        { type: "parameterGroups", id: id ?? undefined },
      ],
    }),
    deleteParameterGroup: builder.mutation<
      void,
      Pick<parameterGroupType, "id">
    >({
      query: ({ id }) => ({
        url: `parameter-groups/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: (_r, _e, { id }) => [
        "parameterGroups",
        { type: "parameterGroups", id: id ?? undefined },
      ],
    }),
    getParametersByCategory: builder.query<parameterType[], string>({
      query: (id: string) => `parameters/by-category/${id}`,
      providesTags: ["parameters"],
    }),
    getParameters: builder.query<parametersType, string>({
      query: (query) => {
        if (query) return `parameters${query}`;
        return `parameters`;
      },
      providesTags: ["parameters"],
    }),
    getParameter: builder.query<parameterType, string>({
      query: (id: string) => `parameters/${id}`,
      providesTags: (_r, _e, id) => [{ type: "parameters", id }],
    }),
    createParameter: builder.mutation<void, Partial<parameterType>>({
      query: ({ ...post }) => ({
        url: `parameters`,
        method: "POST",
        body: post,
      }),
      invalidatesTags: ["parameters"],
    }),
    editParameter: builder.mutation<
      void,
      Partial<parameterType> & Pick<parameterType, "id">
    >({
      query: ({ id, ...patch }) => ({
        url: `parameters/${id}`,
        method: "PATCH",
        body: patch,
      }),
      invalidatesTags: (_r, _e, { id }) => [
        "parameters",
        { type: "parameters", id: id ?? undefined },
      ],
    }),
    deleteParameter: builder.mutation<void, Pick<parameterType, "id">>({
      query: ({ id }) => ({
        url: `parameters/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: (_r, _e, { id }) => [
        "parameters",
        { type: "parameters", id: id ?? undefined },
      ],
    }),
    getInvoices: builder.query<invoicesType, string | null>({
      query: (query) => {
        if (query) return `invoices${query}`;
        return `invoices`;
      },
      providesTags: ["invoices"],
    }),
    getInvoice: builder.query<invoiceType, string>({
      query: (id: string) => `invoices/${id}`,
      providesTags: (_r, _e, id) => [{ type: "invoices", id }],
    }),
    createInvoice: builder.mutation<void, Partial<invoiceType>>({
      query: ({ ...post }) => ({
        url: `invoices`,
        method: "POST",
        body: post,
      }),
      invalidatesTags: (_r, _e, { id }) => [
        "invoices",
        "products",
        { type: "invoices", id: id ?? undefined },
      ],
    }),
    editInvoice: builder.mutation<
      void,
      Partial<invoiceType> & Pick<invoiceType, "id">
    >({
      query: ({ id, ...patch }) => ({
        url: `invoices/${id}`,
        method: "PATCH",
        body: patch,
      }),
      invalidatesTags: (_r, _e, { id }) => [
        "invoices",
        "products",
        { type: "invoices", id: id ?? undefined },
      ],
    }),
    deleteInvoice: builder.mutation<void, Pick<invoiceType, "id">>({
      query: ({ id }) => ({
        url: `invoices/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: (_r, _e, { id }) => [
        "invoices",
        ,
        "products",
        { type: "invoices", id: id ?? undefined },
      ],
    }),
    getPersons: builder.query<personsType, string | null>({
      query: (query) => {
        if (query) return `persons${query}`;
        return `persons`;
      },
      providesTags: ["persons", "products"],
    }),
    getPerson: builder.query<personType, string>({
      query: (id: string) => `persons/${id}`,
      providesTags: (_r, _e, id) => [{ type: "persons", id }],
    }),
    createPerson: builder.mutation<void, Partial<personType>>({
      query: ({ ...post }) => ({
        url: `persons`,
        method: "POST",
        body: post,
      }),
      invalidatesTags: ["persons"],
    }),
    editPerson: builder.mutation<
      void,
      Partial<personType> & Pick<personType, "id">
    >({
      query: ({ id, ...patch }) => ({
        url: `persons/${id}`,
        method: "PATCH",
        body: patch,
      }),
      invalidatesTags: (_r, _e, { id }) => [
        "persons",
        { type: "persons", id: id ?? undefined },
      ],
    }),
    deletePerson: builder.mutation<void, Pick<personType, "id">>({
      query: ({ id }) => ({
        url: `persons/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: (_r, _e, { id }) => [
        "persons",
        { type: "persons", id: id ?? undefined },
      ],
    }),
    getAccounts: builder.query<accountsType, string | null>({
      query: (query) => {
        if (query) return `accounts${query}`;
        return `accounts`;
      },
      providesTags: ["accounts"],
    }),
    getParentAccounts: builder.query<accountType[], void>({
      query: () => `parent_accounts`,
      providesTags: ["accounts"],
    }),
    getAccount: builder.query<accountType, string>({
      query: (id: string) => `accounts/${id}`,
      providesTags: (_r, _e, id) => [{ type: "accounts", id }],
    }),
    createAccount: builder.mutation<void, Partial<accountType>>({
      query: ({ ...post }) => ({
        url: `accounts`,
        method: "POST",
        body: post,
      }),
      invalidatesTags: ["accounts"],
    }),
    editAccount: builder.mutation<
      void,
      Partial<accountType> & Pick<accountType, "id">
    >({
      query: ({ id, ...patch }) => ({
        url: `accounts/${id}`,
        method: "PATCH",
        body: patch,
      }),
      invalidatesTags: (_r, _e, { id }) => [
        "accounts",
        { type: "accounts", id: id ?? undefined },
      ],
    }),
    deleteAccount: builder.mutation<void, Pick<accountType, "id">>({
      query: ({ id }) => ({
        url: `accounts/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: (_r, _e, { id }) => [
        "accounts",
        { type: "accounts", id: id ?? undefined },
      ],
    }),
    getBanks: builder.query<banksType, string | null>({
      query: (query) => {
        if (query) return `banks${query}`;
        return `banks`;
      },
      providesTags: ["banks"],
    }),
    getBank: builder.query<bankType, string>({
      query: (id: string) => `banks/${id}`,
      providesTags: (_r, _e, id) => [{ type: "banks", id }],
    }),
    createBank: builder.mutation<void, Partial<bankType>>({
      query: ({ ...post }) => ({
        url: `banks`,
        method: "POST",
        body: post,
      }),
      invalidatesTags: ["banks"],
    }),
    editBank: builder.mutation<void, Partial<brandType> & Pick<bankType, "id">>(
      {
        query: ({ id, ...patch }) => ({
          url: `banks/${id}`,
          method: "PATCH",
          body: patch,
        }),
        invalidatesTags: (_r, _e, { id }) => [
          "banks",
          { type: "banks", id: id ?? undefined },
        ],
      },
    ),
    deleteBank: builder.mutation<void, Pick<bankType, "id">>({
      query: ({ id }) => ({
        url: `banks/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: (_r, _e, { id }) => [
        "banks",
        { type: "banks", id: id ?? undefined },
      ],
    }),
    getChecks: builder.query<checksType, string | null>({
      query: (query) => {
        if (query) return `checks${query}`;
        return `checks`;
      },
      providesTags: ["checks"],
    }),
    getCheck: builder.query<checkType, string>({
      query: (id: string) => `checks/${id}`,
      providesTags: (_r, _e, id) => [{ type: "checks", id }],
    }),
    createCheck: builder.mutation<void, Partial<checkType>>({
      query: ({ ...post }) => ({
        url: `checks`,
        method: "POST",
        body: post,
      }),
      invalidatesTags: ["checks"],
    }),
    editCheck: builder.mutation<
      void,
      Partial<checkType> & Pick<checkType, "id">
    >({
      query: ({ id, ...patch }) => ({
        url: `checks/${id}`,
        method: "PATCH",
        body: patch,
      }),
      invalidatesTags: (_r, _e, { id }) => [
        "checks",
        { type: "checks", id: id ?? undefined },
      ],
    }),
    deleteCheck: builder.mutation<void, Pick<checkType, "id">>({
      query: ({ id }) => ({
        url: `checks/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: (_r, _e, { id }) => [
        "checks",
        { type: "checks", id: id ?? undefined },
      ],
    }),
    getCheckBands: builder.query<checkBandsType, string | null>({
      query: (query) => {
        if (query) return `check-bands${query}`;
        return `check-bands`;
      },
      providesTags: ["checkBands"],
    }),
    getCheckBand: builder.query<checkBandType, string>({
      query: (id: string) => `check-bands/${id}`,
      providesTags: (_r, _e, id) => [{ type: "checkBands", id }],
    }),
    createCheckBand: builder.mutation<void, Partial<checkBandType>>({
      query: ({ ...post }) => ({
        url: `check-bands`,
        method: "POST",
        body: post,
      }),
      invalidatesTags: ["checkBands"],
    }),
    editCheckBand: builder.mutation<
      void,
      Partial<checkBandType> & Pick<checkBandType, "id">
    >({
      query: ({ id, ...patch }) => ({
        url: `check-bands/${id}`,
        method: "PATCH",
        body: patch,
      }),
      invalidatesTags: (_r, _e, { id }) => [
        "checkBands",
        { type: "checkBands", id: id ?? undefined },
      ],
    }),
    deleteCheckBand: builder.mutation<void, Pick<checkBandType, "id">>({
      query: ({ id }) => ({
        url: `check-bands/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: (_r, _e, { id }) => [
        "checkBands",
        { type: "checkBands", id: id ?? undefined },
      ],
    }),
    getVouchers: builder.query<vouchersType, string | null>({
      query: (query) => {
        if (query) return `vouchers${query}`;
        return `vouchers`;
      },
      providesTags: ["vouchers"],
    }),
    getVoucher: builder.query<voucherType, string>({
      query: (id: string) => `vouchers/${id}`,
      providesTags: (_r, _e, id) => [{ type: "vouchers", id }],
    }),
    createVoucher: builder.mutation<void, Partial<voucherType>>({
      query: ({ ...post }) => ({
        url: `vouchers`,
        method: "POST",
        body: post,
      }),
      invalidatesTags: ["vouchers"],
    }),
    editVoucher: builder.mutation<
      void,
      Partial<voucherType> & Pick<voucherType, "id">
    >({
      query: ({ id, ...patch }) => ({
        url: `vouchers/${id}`,
        method: "PATCH",
        body: patch,
      }),
      invalidatesTags: (_r, _e, { id }) => [
        "vouchers",
        { type: "vouchers", id: id ?? undefined },
      ],
    }),
    deleteVoucher: builder.mutation<void, Pick<voucherType, "id">>({
      query: ({ id }) => ({
        url: `vouchers/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: (_r, _e, { id }) => [
        "vouchers",
        { type: "vouchers", id: id ?? undefined },
      ],
    }),
    getInvoiceProductsGroups: builder.query<
      invoiceProductsGroupsType,
      string | null
    >({
      query: (query) => {
        if (query) return `invoice_Products_groups${query}`;
        return `invoice_Products_groups`;
      },
      providesTags: ["invoiceProductsGroup"],
    }),
    getInvoiceProductsGroup: builder.query<invoiceProductsGroupType, string>({
      query: (id: string) => `invoice_Products_groups/${id}`,
      providesTags: (_r, _e, id) => [{ type: "invoiceProductsGroup", id }],
    }),
    createInvoiceProductsGroup: builder.mutation<
      void,
      Partial<invoiceProductsGroupType>
    >({
      query: ({ ...post }) => ({
        url: `invoice_Products_groups`,
        method: "POST",
        body: post,
      }),
      invalidatesTags: ["invoiceProductsGroup"],
    }),
    editInvoiceProductsGroup: builder.mutation<
      void,
      Partial<invoiceProductsGroupType> & Pick<invoiceProductsGroupType, "id">
    >({
      query: ({ id, ...patch }) => ({
        url: `invoice_Products_groups/${id}`,
        method: "PATCH",
        body: patch,
      }),
      invalidatesTags: (_r, _e, { id }) => [
        "invoiceProductsGroup",
        { type: "invoiceProductsGroup", id: id ?? undefined },
      ],
    }),
    deleteInvoiceProductsGroup: builder.mutation<
      void,
      Pick<invoiceProductsGroupType, "id">
    >({
      query: ({ id }) => ({
        url: `invoice_Products_groups/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: (_r, _e, { id }) => [
        "invoiceProductsGroup",
        { type: "invoiceProductsGroup", id: id ?? undefined },
      ],
    }),
    signup: builder.mutation<void, Partial<signupType>>({
      query: ({ ...patch }) => ({
        url: `auth/signup`,
        method: "POST",
        body: patch,
      }),
    }),
    signin: builder.mutation<void, Partial<signinType>>({
      query: ({ ...patch }) => ({
        url: `auth/signin`,
        method: "POST",
        body: patch,
      }),
    }),
  }),
});

export const {
  useGetCategoriesQuery,
  useGetCategoryQuery,
  useGetParentCategoriesQuery,
  useGetParentCategoriesForAccountingQuery,
  useCreateCategoryMutation,
  useEditCategoryMutation,
  useDeleteCategoryMutation,
  useGetAccountsQuery,
  useGetAccountQuery,
  useGetParentAccountsQuery,
  useCreateAccountMutation,
  useEditAccountMutation,
  useDeleteAccountMutation,
  useGetProductsQuery,
  useGetProductsForAccountsQuery,
  useGetProductQuery,
  useCreateProductMutation,
  useEditProductMutation,
  useDeleteProductMutation,
  useGetBrandsQuery,
  useGetBrandQuery,
  useCreateBrandMutation,
  useEditBrandMutation,
  useDeleteBrandMutation,
  useGetBanksQuery,
  useGetBankQuery,
  useCreateBankMutation,
  useEditBankMutation,
  useDeleteBankMutation,
  useGetChecksQuery,
  useGetCheckQuery,
  useCreateCheckMutation,
  useEditCheckMutation,
  useDeleteCheckMutation,
  useGetParameterGroupsQuery,
  useGetParameterGroupQuery,
  useCreateParameterGroupMutation,
  useEditParameterGroupMutation,
  useDeleteParameterGroupMutation,
  useGetInvoicesQuery,
  useGetInvoiceQuery,
  useCreateInvoiceMutation,
  useEditInvoiceMutation,
  useDeleteInvoiceMutation,
  useGetParametersQuery,
  useGetParametersByCategoryQuery,
  useGetParameterQuery,
  useCreateParameterMutation,
  useEditParameterMutation,
  useDeleteParameterMutation,
  useGetPersonsQuery,
  useGetPersonQuery,
  useCreatePersonMutation,
  useEditPersonMutation,
  useDeletePersonMutation,
  useGetCheckBandsQuery,
  useGetCheckBandQuery,
  useCreateCheckBandMutation,
  useEditCheckBandMutation,
  useDeleteCheckBandMutation,
  useGetImagesQuery,
  useGetImageQuery,
  useCreateImageMutation,
  useEditImageMutation,
  useDeleteImageMutation,
  useGetVouchersQuery,
  useGetVoucherQuery,
  useCreateVoucherMutation,
  useEditVoucherMutation,
  useDeleteVoucherMutation,
  useGetInvoiceProductsGroupsQuery,
  useGetInvoiceProductsGroupQuery,
  useCreateInvoiceProductsGroupMutation,
  useEditInvoiceProductsGroupMutation,
  useDeleteInvoiceProductsGroupMutation,
  useSignupMutation,
  useSigninMutation,
} = api;
