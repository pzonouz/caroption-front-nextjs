import { invoiceItemType, invoiceType, personType } from "@/app/schemas";
import { GetCookieHeaders } from "@/app/serverUtils";
import { Box, Typography } from "@mui/material";
import { format } from "date-fns-jalali";

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "نمایش فاکتور",
};

const page = async ({ params }: { params: Promise<{ id: string }> }) => {
  const PriceCount = (price: string, count: string): string => {
    return FormatNumber(
      (
        Number(count?.replaceAll(",", "")) * Number(price?.replaceAll(",", ""))
      ).toString(),
    );
  };

  const Total = (discount: string, priceCount: string): string => {
    return FormatNumber(
      (
        Number(priceCount?.replaceAll(",", "")) -
        Number(discount?.replaceAll(",", ""))
      ).toString(),
    );
  };

  const getInvoiceTotal = (rows: invoiceItemType[]) => {
    const total = rows?.reduce((acc, current) => {
      const price = Number(current?.price?.replaceAll(",", "")) || 0;
      const count = Number(current?.count?.replaceAll(",", "")) || 0;
      const discount = Number(current?.discount?.replaceAll(",", "")) || 0;
      const priceCountWithDiscount = price * count - discount;
      return acc + priceCountWithDiscount;
    }, 0);

    return FormatNumber(String(total));
  };
  const cookieHeaders = await GetCookieHeaders();
  const { id } = await params;
  const invoiceRes = await fetch(`${process.env.BACKEND_URL}/invoices/${id}`, {
    headers: { Cookie: cookieHeaders },
  });
  const invoice: invoiceType = await invoiceRes?.json();
  const personRes = await fetch(
    `${process.env.BACKEND_URL}/persons/${invoice?.personId}`,
    { headers: { Cookie: cookieHeaders } },
  );
  const person: personType = await personRes.json();
  const formattedDate = format(new Date(invoice?.date || ""), "yyyy/MM/dd");

  const FormatNumber = (value: string) =>
    value.replace(/\D/g, "").replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return (
    <Box className="relative">
      <Box className="rotate-90 absolute top-1/2 -right-20 translate-y-1/2">
        پیمان خلیلی 09148998933
      </Box>
      <Box
        className="
        border-2 border-solid w-[calc(100vw-2rem)] max-w-[14cm] mx-auto mt-5"
      >
        <Box id="invoice-header" className="w-full">
          <Box id="invoice-titles">
            <Box className="text-3xl font-extrabold mt-5 text-center">
              کارآپشن
            </Box>
            <Box className="text-xl mt-2 text-center">
              {invoice?.type == "SELL" ? (
                <Box>فاکتور فروش</Box>
              ) : (
                <Box>فاکتور خرید</Box>
              )}
            </Box>
          </Box>
          <Box className="flex items-center justify-between px-2">
            <Box className="flex gap-1 justify-end items-center px-2">
              <Box>شماره فاکتور:</Box>
              <Box className="">{invoice?.number}</Box>
            </Box>
            <Box className="flex gap-1 justify-end items-center px-2">
              <Box>تاریخ:</Box>
              <Box className="">{formattedDate}</Box>
            </Box>
          </Box>
          <Box
            component="fieldset"
            sx={{
              border: "1px solid",
              borderRadius: 2,
              mx: 2,
              p: 1,
            }}
          >
            <Box
              component="legend"
              sx={{
                px: 1,
                fontSize: 14,
                fontWeight: 500,
              }}
            >
              اطلاعات مشتری
            </Box>
            <Box className="grid grid-cols-2">
              <Box className="flex gap-2">
                <Typography>نام مشتری:</Typography>
                <Typography>
                  {person?.name} {person?.firstName}
                </Typography>
              </Box>
              <Box className="flex gap-2">
                <Typography>شماره تماس:</Typography>
                <Typography>{person?.phoneNumber}</Typography>
              </Box>
            </Box>
            <Box className="flex gap-2">
              <Typography>آدرس:</Typography>
              <Typography>{person?.address}</Typography>
            </Box>
          </Box>
        </Box>
        <Box className="mx-4 mt-4" id="rows">
          <Box
            id="headers"
            className="flex flex-row border border-solid w-full items-center text-sm font-bold"
          >
            <Box className="w-9 text-center">ردیف</Box>
            <Box className="w-32 border-r text-center">نام کالا</Box>
            <Box className="w-10 border-r text-center">تعداد</Box>
            <Box className="w-20 border-r text-center">فی</Box>
            <Box className="w-20 border-r text-center">تعداد*فی</Box>
            <Box className="w-20 border-r text-center">تخفیف</Box>
            <Box className="border-r text-center w-24">کل</Box>
          </Box>
          <Box id="rows" className=" text-sm w-full">
            {invoice?.items?.map((item, index) => {
              return (
                <Box
                  key={item?.productId}
                  className="border-b border-t-0 border"
                >
                  <Box
                    id="rows"
                    className="flex border-b text-center last:border-0 items-stretch"
                  >
                    <Box className="w-9 flex items-center justify-center">
                      {index + 1}
                    </Box>
                    <Box className="w-32 text-sm border-r flex items-center justify-center">
                      {item?.productName}
                    </Box>
                    <Box className="w-10 border-r flex justify-center items-center ">
                      {item?.count}
                    </Box>
                    <Box className="w-20 border-r flex justify-center items-center">
                      {FormatNumber(item?.price || "")}
                    </Box>
                    <Box className="w-20 border-r flex justify-center items-center">
                      {FormatNumber(
                        (
                          Number(item?.price?.replaceAll(",", "")) *
                          Number(item?.count?.replaceAll(",", ""))
                        ).toString(),
                      )}
                    </Box>
                    <Box className="w-20 border-r flex justify-center items-center">
                      {item?.discount || "0"}
                    </Box>
                    <Box className="border-r w-24 flex justify-center items-center">
                      {Total(
                        item?.discount || "0",
                        PriceCount(item?.price || "0", item?.count || "0"),
                      )}
                    </Box>
                  </Box>
                </Box>
              );
            })}
          </Box>
        </Box>
        <Box className="border mt-2 flex mx-4" id="sum">
          <Box className="flex-1 flex justify-end items-center gap-2 -mr-12">
            <Box className="px-2">مجموع تعداد</Box>
          </Box>
          <Box className="w-10 flex items-center justify-center border-x">
            {invoice?.items?.reduce((acc, current) => {
              acc += Number(current?.count || 0);
              return acc;
            }, 0)}
          </Box>
          <Box className="flex-1 flex justify-end items-center gap-2 pr-2">
            <Box className="px-2">جمع کل</Box>
          </Box>
          <Box className="w-24 flex items-center justify-center border-r">
            {getInvoiceTotal(invoice?.items)}
          </Box>
        </Box>
        <Box id="invoice-footer">
          {invoice?.description && (
            <Box className="mx-4 flex items-center gap-4 mt-2">
              <Box>توضیحات فاکتور:</Box>
              <Box>{invoice?.description}</Box>
            </Box>
          )}

          <Box className="mx-4 flex items-center gap-4 mt-2">
            <Box>آدرس:</Box>
            <Box>اردبیل- میدان جهاد - ابتدای جام جم - کارآپشن</Box>
          </Box>
          <Box className="mx-4 flex items-center gap-4 mt-2">
            <Box>شماره تلفن:</Box>
            <Box>09196631457</Box>
            <Box>-</Box>
            <Box>04533814065</Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};
export default page;
