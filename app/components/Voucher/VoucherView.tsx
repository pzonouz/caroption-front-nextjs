"use client";
import { voucherType } from "@/app/schemas";
import { FormatNumber } from "@/app/utils";
import { retry } from "@reduxjs/toolkit/query";

export const VoucherView = ({ voucher }: { voucher: voucherType }) => (
  <table id="voucher_rows" className="border w-full mt-2">
    <thead id="rows-header" className="flex flex-row items-center w-full">
      <tr className="border-b w-full">
        <th className="border-l w-12">ردیف</th>
        <th className="border-l w-72">نام سرفصل</th>
        <th className="border-l w-32">بدهکار</th>
        <th className="border-l w-32">بستانکار</th>
        <th className=" w-80">توضیحات</th>
      </tr>
    </thead>
    <tbody id="rows" className="">
      {voucher?.items?.map((item, index) => (
        <tr
          key={item?.id}
          className="flex flex-row items-center border-b last:border-b-0"
        >
          <td className="w-12 border-l px-2">{index}</td>
          {item?.accountName && (
            <td className="w-72 border-l px-2">
              {item?.accountName} - {item?.accountCode}
            </td>
          )}
          {item?.personName && (
            <td className="w-72 border-l px-2">
              {item?.personName} - {item?.personFirstName} - {item?.personPhone}
            </td>
          )}
          <td className="w-32 border-l px-2">
            {FormatNumber(item?.debit ?? "")}
          </td>
          <td className="w-32 border-l px-2">
            {FormatNumber(item?.credit ?? "")}
          </td>
          <td className="w-80 px-2">{item?.description}</td>
        </tr>
      ))}
      <tr className="flex flex-row items-center border-b last:border-b-0">
        <td className="w-12 px-2"></td>
        <td className="w-72 border-l  px-2"></td>
        <td className="w-32 border-l px-2">
          {FormatNumber(
            voucher?.items
              ?.reduce((acc, curr) => {
                acc += Number(curr.debit?.replaceAll(",", ""));
                return acc;
              }, 0)
              .toString() ?? "",
          )}
        </td>
        <td className="w-32 px-2">
          {FormatNumber(
            voucher.items
              ?.reduce((acc, curr) => {
                acc += Number(curr.credit?.replaceAll(",", ""));
                return acc;
              }, 0)
              .toString() ?? "",
          )}
        </td>
        <td className="w-80 px-2"></td>
      </tr>
    </tbody>
    <tfoot></tfoot>
  </table>
);
