"use client";
import { ProductForm } from "./ProductForm";

export const CreateProduct = ({
  avvalDoreh = false,
}: {
  avvalDoreh?: boolean;
}) => {
  return <ProductForm avvalDoreh={avvalDoreh} />;
};
