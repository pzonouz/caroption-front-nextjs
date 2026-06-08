import AdminMenu from "@/app/components/Navigation/AdminMenu";
import { GetCookieHeaders } from "@/app/serverUtils";
import { AppBar, Toolbar } from "@mui/material";
import { Metadata } from "next";
import { redirect } from "next/navigation";
import React from "react";

export const metadata: Metadata = {
  title: { default: "", template: "ادمین- %s" },
  description:
    "مانیتور خودرو ماشین ردیاب کلاچ برقی سیستم صوتی باند کامپوننت دمپینگ کروز کنترل کنترل مدیا خدمات تخصصی برق الکترونیک خودرو ریمپ تیونینگ",
};
const layout = async ({ children }: { children: React.ReactNode }) => {
  const cookieHeaders = await GetCookieHeaders();
  const settingsRes = await fetch(`${process.env.BACKEND_URL}/settings`, {
    cache: "no-cache",
    headers: { Cookie: cookieHeaders },
  });
  if (settingsRes.status === 401) {
    redirect("/auth/signin");
  }

  // handle other errors
  if (!settingsRes.ok) {
    return <div>خطا در دریافت تنظیمات</div>;
  }
  const settings = await settingsRes.json();
  // handle unauthorized

  const avvalDoreh = settings[0].value == "YES" ? true : false;
  const adminMenuTeyyehDoreh = [
    { label: "خانه", href: "/admin" },
    { label: "دسته بندی", href: "/admin/categories" },
    { label: "کالاها", href: "/admin/products" },
    { label: "برندها", href: "/admin/brands" },
    {
      label: "پارامترها",
      children: [
        { label: "دسته بندی", href: "/admin/parameter-groups" },
        { label: "پارامترها", href: "/admin/parameters" },
      ],
    },
    {
      label: "حسابداری",
      children: [
        {
          label: "عملیات مالی",
          href: "/admin/financial-operations",
        },
        {
          label: "عملیات ویژه",
          children: [
            {
              label: "افزایش درصدی کالا",
              href: "/admin/raise-products-sell-price-by-percentage-categories",
            },
          ],
        },
        { label: "کالاها", href: "/admin/productsforaccounting" },
        { label: "سرفصلها", href: "/admin/accounts" },
        { label: "اسناد", href: "/admin/vouchers" },
        { label: "افراد", href: "/admin/persons" },
        { label: "بانکها", href: "/admin/banks" },
        { label: "چکها", href: "/admin/checks" },
        { label: "دسته چکها", href: "/admin/check-bands" },
        {
          label: "فاکتورها",
          children: [
            { label: "فروش", href: "/admin/sell-invoices" },
            { label: "تسویه فاکتور فروش", href: "/admin/sell-invoices" },
            { label: "خرید", href: "/admin/buy-invoices" },
            { label: "تسویه فاکتور خرید", href: "/admin/sell-invoices" },
            { label: "گروه کالاها", href: "/admin/invoice-products-groups" },
          ],
        },
        {
          label: "اصلاحات اول دوره",
          href: "/admin/avval_doreh_edit",
        },
        {
          label: "گزارشات",
          children: [
            {
              label: "حسابداری",
              children: [
                {
                  label: "دفتر روزنامه",
                  href: "/admin/reports/daily-activities-details",
                },
              ],
            },
            {
              label: "کالا",
              children: [
                {
                  label: "معین کالا",
                  href: "/admin/reports/products-activities-details",
                },
              ],
            },
            {
              label: "صندوق",
              href: "/admin/reports/cashes-activities-details",
            },
            {
              label: "طرف حساب",
              children: [
                {
                  label: "معین اشخاص",
                  href: "/admin/reports/persons-activities-details",
                },
              ],
            },
            {
              label: "بانکها",
              children: [
                {
                  label: "معین بانکها",
                  href: "/admin/reports/banks-activities-details",
                },
              ],
            },
          ],
        },
      ],
    },
    {
      label: "بکآپ گیری",
      href: `${process.env.NEXT_PUBLIC_BACKEND_URL}/backup`,
      a: true,
    },
    {
      label: "بازیابی بکآپ",
      href: `/admin/restore`,
    },
  ];
  const adminMenuAvvalDoreh = [
    { label: "خانه", href: "/admin" },
    { label: "دسته بندی", href: "/admin/categories" },
    { label: "کالاها", href: "/admin/products" },
    { label: "برندها", href: "/admin/brands" },
    {
      label: "پارامترها",
      children: [
        { label: "دسته بندی", href: "/admin/parameter-groups" },
        { label: "پارامترها", href: "/admin/parameters" },
      ],
    },
    {
      label: "حسابداری  اول دوره",
      children: [
        { label: "کالاها", href: "/admin/productsforaccounting" },
        { label: "سرفصلها", href: "/admin/accounts" },
        { label: "افراد", href: "/admin/persons" },
        { label: "بانکها", href: "/admin/banks" },
        { label: "چکها", href: "/admin/checks" },
        { label: "دسته چکها", href: "/admin/check-bands" },
        { label: "بستن اول دوره", href: "/admin/finish-avvaldoreh" },
      ],
    },
    {
      label: "بکآپ گیری",
      href: `${process.env.NEXT_PUBLIC_BACKEND_URL}/backup`,
      a: true,
    },
    {
      label: "بازیابی بکآپ",
      href: `/admin/restore`,
    },
  ];
  return (
    <div>
      <AppBar className="print:hidden">
        <Toolbar>
          <AdminMenu
            AdminMenu={avvalDoreh ? adminMenuAvvalDoreh : adminMenuTeyyehDoreh}
          />
        </Toolbar>
      </AppBar>
      {children}
    </div>
  );
};

export default layout;
