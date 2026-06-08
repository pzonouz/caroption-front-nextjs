"use client";
import { useGetPersonsQuery } from "@/app/lib/api";
import { ActivitiesDetailsPage } from "./ActivitiesDetailsPage";

export const PersonsActivitiesDetailsPage = () => {
  const { data: persons, isFetching } = useGetPersonsQuery("");
  return (
    <ActivitiesDetailsPage
      data={persons?.rows ?? []}
      loading={isFetching}
      routePath="person"
      keyColumns={["name", "firstName", "phoneNumber"]}
    />
  );
};
