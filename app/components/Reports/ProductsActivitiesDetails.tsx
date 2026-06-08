"use client";
import { useGetProductsForAccountsQuery } from "@/app/lib/api";
import { ActivitiesDetailsPage } from "./ActivitiesDetailsPage";

export const ProductsActivitiesDetailsPage = () => {
  const { data: products, isFetching } = useGetProductsForAccountsQuery("");
  return (
    <ActivitiesDetailsPage
      data={products?.rows ?? []}
      routePath="product"
      keyColumns={["name"]}
      loading={isFetching}
    />
  );
};
