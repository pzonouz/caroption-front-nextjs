import * as z from "zod";
export const categorySchema = z.object({
  id: z.string().optional().nullish().nullable(),
  name: z.string().min(1, { message: "نام را وارد کنید" }),
  description: z.string().optional().nullish().nullable(),
  priority: z.string().optional().nullish().nullable(),
  imageId: z.string().optional().nullish().nullable(),
  imageUrl: z.string().optional().nullish().nullable(),
  show: z.boolean(),
  slug: z.string().optional().nullish().nullable(),
  parentId: z.string().optional().nullish().nullable(),
  parentName: z.string().optional().nullish().nullable(),
  createdAt: z.string().optional().nullish().nullable(),
  updatedAt: z.string().optional().nullish().nullable(),
});
export const accountSchema = z.object({
  id: z.string().optional().nullish().nullable(),
  name: z.string().min(1, { message: "نام را وارد کنید" }),
  code: z.string().min(1, { message: "کد را وارد کنید" }),
  parentId: z.string().optional().nullish().nullable(),
  parentName: z.string().optional().nullish().nullable(),
  createdAt: z.string().optional().nullish().nullable(),
});
export const brandSchema = z.object({
  id: z.string().optional().nullish().nullable(),
  name: z.string().min(1, { message: "نام را وارد کنید" }),
  description: z.string().optional().nullish().nullable(),
  createdAt: z.string().optional().nullish().nullable(),
  updatedAt: z.string().optional().nullish().nullable(),
});
export const bankSchema = z.object({
  id: z.string().optional().nullish().nullable(),
  name: z.string().min(1, { message: "نام را وارد کنید" }),
  branch: z.string().min(1, { message: "نام شعبه را وارد کنید" }),
  number: z.string().min(1, { message: "شماره حساب را وارد کنید" }),
  shaba: z.string().length(24, { message: "24 رقم" }),
  firstBalance: z.string().min(1, { message: "مبلغ اول دوره را وارد کنید" }),
  type: z.enum(["jari", "gharz"]),
  createdAt: z.string().optional().nullish().nullable(),
  updatedAt: z.string().optional().nullish().nullable(),
});
export const checkSchema = z.object({
  id: z.string().optional().nullish().nullable(),
  name: z.string(),
  type: z.string().optional().nullish().nullish(),
  checkNumber: z.string().min(1, { message: "شماره چک را وارد کنید" }),
  sayyad: z.string().length(16, { message: "16 رقم را وارد کنید" }),
  amount: z.string().min(1, { message: "مبلغ را وارد کنید" }),
  bankName: z.string().min(1, { message: "نام بانک را وارد کنید" }),
  dueDate: z.date().min(1, { message: "تاریخ سر رسید را وارد کنید" }),
  personId: z.string().min(1, { message: "طرف حساب را مشخص کنید" }),
  status: z.string().optional().nullish().nullable(),
  checkBandId: z.string().optional().nullish().nullable(),
  description: z.string().optional().nullish().nullable(),
  createdAt: z.string().optional().nullish().nullable(),
  updatedAt: z.string().optional().nullish().nullable(),
});
export const checkBandSchema = z.object({
  id: z.string().optional().nullish().nullable(),
  name: z.string(),
  serial: z.string().min(1, { message: "سری چک را وارد کنید" }),
  count: z.string().min(1, { message: "تعداد چک رو وارد کنید" }),
  startNumber: z.string().min(1, { message: "شماره شروع چک را وارد کنید" }),
  endNumber: z.string().min(1, { message: "شماره پایان چک را وارد کنید" }),
  usedNumbers: z.array(z.string()).readonly().optional(),
  bankName: z.string().readonly().optional().nullish().nullable(),
  bankBranch: z.string().readonly().optional().nullish().nullable(),
  bankId: z.string().min(1, { message: "یک بانک را انتخاب کنید" }),
  createdAt: z.string().optional().nullish().nullable(),
  updatedAt: z.string().optional().nullish().nullable(),
});
export const invoiceItemSchema = z.object({
  id: z.string().optional().nullish().nullable(),
  description: z.string().optional().nullish().nullable(),
  price: z.string().optional().nullish().nullable(),
  productId: z.string().optional().nullish().nullable(),
  productName: z.string().optional().nullish().nullable(),
  count: z.string().optional().nullish().nullable(),
  discount: z.string().optional().nullish().nullable(),
  createdAt: z.string().optional().nullish().nullable(),
  updatedAt: z.string().optional().nullish().nullable(),
});
export const invoiceSchema = z.object({
  id: z.string().optional().nullish().nullable(),
  name: z.string(),
  personId: z.string().min(1, { message: "نام را وارد کنید" }),
  personName: z.string().optional().nullish().nullable(),
  description: z.string().optional().nullish().nullable(),
  discount: z.string().optional().nullish().nullable(),
  number: z.string().optional().readonly(),
  total: z.string(),
  type: z.enum(["SELL", "BUY"]),
  items: z.array(invoiceItemSchema).min(1),
  date: z.date().optional(),
  createdAt: z.string().optional().nullish().nullable(),
  updatedAt: z.string().optional().nullish().nullable(),
});

export const voucherItemSchema = z.object({
  id: z.string().optional().nullish().nullable(),
  accountId: z.string().optional().nullish().nullable(),
  accountName: z.string().optional().nullish().nullable(),
  accountCode: z.string().optional().nullish().nullable(),
  personId: z.string().optional().nullish().nullable(),
  personName: z.string().optional().nullish().nullable(),
  personFirstName: z.string().optional().nullish().nullable(),
  personPhone: z.string().optional().nullish().nullable(),
  debit: z.string().optional().nullish().nullable(),
  credit: z.string().optional().nullish().nullable(),
  description: z.string().optional().nullish().nullable(),
  createdAt: z.string().optional().nullish().nullable(),
  updatedAt: z.string().optional().nullish().nullable(),
});
export const voucherSchema = z.object({
  id: z.string().optional().nullish().nullable(),
  name: z.string().optional().nullish().nullable(),
  voucherNumber: z.string().readonly(),
  date: z.date().optional(),
  description: z.string().optional().nullish().nullable(),
  isInvoice: z.boolean().readonly(),
  items: z.array(voucherItemSchema).min(2),
  createdAt: z.string().optional().nullish().nullable(),
  updatedAt: z.string().optional().nullish().nullable(),
});
export const imageSchema = z.object({
  id: z.string().optional().nullish().nullable(),
  name: z.string().min(1, { message: "نام را وارد کنید" }),
  imageUrl: z.string().min(1, { message: "نام را وارد کنید" }),
  createdAt: z.string().optional().nullish().nullable(),
});
export const parameterGroupSchema = z.object({
  id: z.string().optional().nullish().nullable(),
  name: z.string().min(1, { message: "نام را وارد کنید" }),
  categoryId: z.string().optional().nullish().nullable(),
  categoryName: z.string().optional().nullish().nullable(),
  createdAt: z.string().optional().nullish().nullable(),
});
export const parameterSchema = z.object({
  id: z.string().optional().nullish().nullable(),
  name: z.string().min(1, { message: "نام را وارد کنید" }),
  description: z.string().optional().nullish().nullable(),
  type: z.string(),
  parameterGroupId: z.string().optional().nullish().nullable(),
  parameterGroup: z.string().optional().nullish().nullable(),
  selectables: z.array(z.string()).optional().nullish().nullable(),
  priority: z.string().optional().nullish().nullable(),
  createdAt: z.string().optional().nullish().nullable(),
  updatedAt: z.string().optional().nullish().nullable(),
});
export const productParameterValueSchema = z.object({
  id: z.string().optional().nullish().nullable(),
  productId: z.string().optional().nullish().nullable(),
  parameterId: z.string().optional().nullish().nullable(),
  textValue: z.string().optional().nullish().nullable(),
  boolValue: z.boolean().optional().nullish().nullable(),
  selectableValue: z.string().optional().nullish().nullable(),
  createdAt: z.string().optional().nullish().nullable(),
  updatedAt: z.string().optional().nullish().nullable(),
});
export const productSchema = z
  .object({
    id: z.string().optional().nullish().nullable(),
    name: z.string().min(1, { message: "نام را وارد کنید" }),
    description: z.string().optional().nullish().nullable(),
    info: z.string().optional().nullish().nullable(),
    buyPrice: z.string().optional().nullish().nullable(),
    sellPrice: z.string().min(1, { message: "قیمت را وارد کنید" }),
    count: z.string().optional(),
    currentCount: z.string().optional().nullish().nullable(),
    categoryId: z.uuid(),
    brandId: z.string().optional(),
    entityId: z.string().optional().nullish().nullable(),
    entityName: z.string().optional().nullish().nullable(),
    slug: z.string().optional().nullish().nullable(),
    imageId: z.string().optional().nullish().nullable(),
    imageUrl: z.string().optional().nullish().nullable(),
    show: z.boolean().optional().nullish().nullable(),
    position: z.string().optional().nullish().nullable(),
    isService: z.boolean().optional(),
    generatable: z.boolean().optional().nullish().nullable(),
    generated: z.boolean().optional().nullish().nullable(),
    code: z.string().optional().nullish().nullable(),
    brand: z.string().optional().nullish().nullable(),
    parameters: z.array(parameterSchema),
    productParameterValues: z.array(productParameterValueSchema),
    createdAt: z.string().optional().nullish().nullable(),
    updatedAt: z.string().optional().nullish().nullable(),
    avvaldoreh: z.boolean().optional(),
  })
  .superRefine((data, ctx) => {
    if (data.avvaldoreh && (!data.buyPrice || data.buyPrice.trim() === "")) {
      ctx.addIssue({
        path: ["buyPrice"],
        code: "custom",
        message: "قیمت خرید را وارد کنید",
      });
    }
    if (
      data.avvaldoreh &&
      !data.isService &&
      (!data.count || data.count.trim() === "")
    ) {
      ctx.addIssue({
        path: ["count"],
        code: "custom",
        message: "تعداد را وارد کنید",
      });
    }
    if (!data.isService && (!data.brandId || data.brandId.trim() === "")) {
      ctx.addIssue({
        path: ["brandId"],
        code: "custom",
        message: "برند را وارد کنید",
      });
    }
  });
export const personSchema = z.object({
  id: z.string().optional().nullish().nullable(),
  firstName: z.string().optional().nullish().nullable(),
  name: z.string().min(1, { message: "نام خانوادگی را وارد کنید" }),
  phoneNumber: z.string().min(1, { message: "شماره تلفن را وارد کنید" }),
  address: z.string().optional().nullish().nullable(),
  credit: z.string().optional().nullish().nullable(),
  debit: z.string().optional().nullish().nullable(),
  createdAt: z.string().optional().nullish().nullable(),
  updatedAt: z.string().optional().nullish().nullable(),
});
export const invoiceSettlementSchema = z.object({
  invoiceId: z.string(),
  number: z.string().optional(),
  date: z.date(),
  personId: z.string().min(1, { message: "نام طرف حساب را وارد کنید" }),
  bankId: z.string().optional().nullish().nullable(),
  total: z.string().min(1, { message: "مبلغ را مشخص کنید" }),
  bank: z.string(),
  POS: z.boolean(),
  checks: z.array(checkSchema).default([]),
  cash: z.string(),
  rest: z.string(),
});

export const receiptFromPersonSchema = z.object({
  date: z.date(),
  personId: z.string().min(1, { message: "نام طرف حساب را وارد کنید" }),
  total: z.string().min(1, { message: "مبلغ را مشخص کنید" }),
  bank: z.string().default("0"),
  description: z.string().optional().nullish().nullable(),
  bankId: z.string().optional().nullish().nullable(),
  POS: z.boolean().default(false),
  checks: z.array(z.string()).default([]),
  cash: z.string().default("0"),
});

export const paymentToPersonSchema = z.object({
  date: z.date(),
  personId: z.string().min(1, { message: "نام طرف حساب را وارد کنید" }),
  total: z.string().min(1, { message: "مبلغ را مشخص کنید" }),
  bank: z.string().default("0"),
  description: z.string().optional().nullish().nullable(),
  bankId: z.string().optional().nullish().nullable(),
  POS: z.boolean().default(false),
  checks: z.array(z.string()).default([]),
  cash: z.string().default("0"),
});

export const bankToBankSchema = z
  .object({
    date: z.date(),
    originBankId: z.string().min(1, { message: "نام بانک مبدا را وارد کنید" }),
    destinationBankId: z
      .string()
      .min(1, { message: "نام بانک مقصد را وارد کنید" }),
    total: z.string().min(1, { message: "مبلغ را مشخص کنید" }),
    description: z.string().optional().nullish().nullable(),
  })
  .superRefine((data, ctx) => {
    if (data.destinationBankId == null || data.originBankId == null) return;
    if (data?.originBankId == data?.destinationBankId) {
      ctx.addIssue({
        code: "custom",
        message: "بانک مبدا و مقصد نمیتواند یکسان باشد",
        path: ["originBankId"],
      });
    }
    if (data?.originBankId == data?.destinationBankId) {
      ctx.addIssue({
        code: "custom",
        message: "بانک مبدا و مقصد نمیتواند یکسان باشد",
        path: ["destinationBankId"],
      });
    }
  });

export const cashToBankSchema = z.object({
  date: z.date(),
  bankId: z.string().min(1, { message: "نام بانک را وارد کنید" }),
  total: z.string().min(1, { message: "مبلغ را مشخص کنید" }),
  description: z.string().optional().nullish().nullable(),
});

export const bankToCashSchema = z.object({
  date: z.date(),
  bankId: z.string().min(1, { message: "نام بانک را وارد کنید" }),
  total: z.string().min(1, { message: "مبلغ را مشخص کنید" }),
  description: z.string().optional().nullish().nullable(),
});

export const bankToCostSchema = z.object({
  date: z.date(),
  bankId: z.string().min(1, { message: "نام بانک را وارد کنید" }),
  accountId: z.string().min(1, { message: "سرفصل هزینه را وارد کنید" }),
  total: z.string().min(1, { message: "مبلغ را مشخص کنید" }),
  description: z.string().optional().nullish().nullable(),
});

export const incomeToBankSchema = z.object({
  date: z.date(),
  bankId: z.string().min(1, { message: "نام بانک را وارد کنید" }),
  accountId: z.string().min(1, { message: "سرفصل درآمد وارد کنید" }),
  total: z.string().min(1, { message: "مبلغ را مشخص کنید" }),
  description: z.string().optional().nullish().nullable(),
});

export const signupSchema = z
  .object({
    email: z.email({ message: "ساختار ایمیل درست نیست" }),
    password: z.string().min(1, { message: "پسورد را وارد کنید" }),
    confirmPassword: z.string(),
  })
  .superRefine((val, ctx) => {
    if (val?.confirmPassword !== val.password) {
      ctx.addIssue({
        path: ["confirmPassword"],
        message: "پسورد یکسان نیست",
        code: "custom",
      });
    }
  });

export const invoiceProductsGroupSchema = z.object({
  id: z.string(),
  name: z.string(),
  productIds: z.array(z.string()),
  createdAt: z.string().optional().nullish().nullable(),
});

export const signinSchema = z.object({
  email: z.string().min(1, { message: "ایمیل را وارد کنید" }),
  password: z.string().min(1, { message: "پسورد را وارد کنید" }),
});

export type User = { id: string; email: string; isAdmin: boolean };
export type accountType = z.infer<typeof accountSchema>;
export type accountsType = {
  rows: z.infer<typeof accountSchema>[];
  totalCount: number;
};
export type categoryType = z.infer<typeof categorySchema>;
export type categoriesType = {
  rows: z.infer<typeof categorySchema>[];
  totalCount: number;
};
export type productType = z.infer<typeof productSchema>;
export type productsType = {
  rows: z.infer<typeof productSchema>[];
  totalCount: number;
};
export type brandType = z.infer<typeof brandSchema>;
export type brandsType = {
  rows: z.infer<typeof brandSchema>[];
  totalCount: number;
};
export type bankType = z.infer<typeof bankSchema>;
export type banksType = {
  rows: z.infer<typeof bankSchema>[];
  totalCount: number;
};
export type checkType = z.infer<typeof checkSchema>;
export type checksType = {
  rows: z.infer<typeof checkSchema>[];
  totalCount: number;
};
export type checkBandType = z.infer<typeof checkBandSchema>;
export type checkBandsType = {
  rows: z.infer<typeof checkBandSchema>[];
  totalCount: number;
};
export type imageType = z.infer<typeof imageSchema>;
export type parameterGroupType = z.infer<typeof parameterGroupSchema>;
export type parameterGroupsType = {
  rows: z.infer<typeof parameterGroupSchema>[];
  totalCount: number;
};
export type parameterType = z.infer<typeof parameterSchema>;
export type parametersType = {
  rows: z.infer<typeof parameterSchema>[];
  totalCount: number;
};
export type invoiceType = z.infer<typeof invoiceSchema>;
export type invoicesType = {
  rows: z.infer<typeof invoiceSchema>[];
  totalCount: number;
};

export type invoiceItemType = z.infer<typeof invoiceItemSchema>;

export type voucherType = z.infer<typeof voucherSchema>;
export type vouchersType = {
  rows: z.infer<typeof voucherSchema>[];
  totalCount: number;
};

export type voucherItemType = z.infer<typeof voucherItemSchema>;

export type personType = z.infer<typeof personSchema>;
export type personsType = {
  rows: z.infer<typeof personSchema>[];
  totalCount: number;
};

export type invoiceSettlementType = z.infer<typeof invoiceSettlementSchema>;
export type invoiceProductsGroupType = z.infer<
  typeof invoiceProductsGroupSchema
>;
export type invoiceProductsGroupsType = {
  rows: z.infer<typeof invoiceProductsGroupSchema>[];
  totalCount: number;
};

export type receiptFromPersonType = z.infer<typeof receiptFromPersonSchema>;
export type paymentToPersonType = z.infer<typeof paymentToPersonSchema>;
export type bankToBankType = z.infer<typeof bankToBankSchema>;
export type cashToBankType = z.infer<typeof cashToBankSchema>;
export type bankToCashType = z.infer<typeof bankToCashSchema>;
export type bankToCostType = z.infer<typeof bankToCostSchema>;
export type incomeToBankType = z.infer<typeof incomeToBankSchema>;

export type productParameterValueType = z.infer<
  typeof productParameterValueSchema
>;

export type signupType = z.infer<typeof signupSchema>;
export type signinType = z.infer<typeof signinSchema>;

// Datagrid Types
export type ColDef = {
  field: string;
  headerName: string;
  width: number;
  order: number;
  checked: boolean;
  renderCell: Function;
  transformFunction?: Function;
};
export type SortDirection = "ASC" | "DESC";
export type FilterOperand = "contains" | "<" | ">" | "=<" | "=>" | "IS";
export type GridOptions = {
  sort: { name: string; direction: SortDirection }[];
};
export type SimpleDataGridProps = {
  columns: ColDef[];
  rows: any[];
  options?: GridOptions;
  isLoading: boolean;
};
export type PersonActivitiesDetailType = {
  debit: string;
  credit: string;
  description: string;
  voucherNumber: string;
  voucherDate: Date;
  balance: string;
  netBalance: string;
  balanceType: string;
};
export type ProductActivitiesDetailType = {
  inPrice: string;
  outPrice: string;
  description: string;
  voucherNumber: string;
  voucherDate: Date;
};
export type BankActivitiesDetailType = {
  debit: string;
  credit: string;
  description: string;
  voucherNumber: string;
  voucherDate: Date;
  balance: string;
  netBalance: string;
  balanceType: string;
};
export type CashActivitiesDetailType = {
  debit: string;
  credit: string;
  description: string;
  voucherNumber: string;
  voucherDate: Date;
  balance: string;
  netBalance: string;
  balanceType: string;
};
