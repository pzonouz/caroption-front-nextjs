"use client";
import { useGetBanksQuery } from "@/app/lib/api";
import { bankType } from "@/app/schemas";
import { ActivitiesDetailsPage } from "./ActivitiesDetailsPage";

export const BanksActivitiesDetailsPage = () => {
  const { data: banks, isFetching } = useGetBanksQuery("");
  return (
    <ActivitiesDetailsPage<bankType>
      loading={isFetching}
      data={banks?.rows ?? []}
      routePath="bank"
      keyColumns={["name", "branch", "number"]}
    />
  );
};
