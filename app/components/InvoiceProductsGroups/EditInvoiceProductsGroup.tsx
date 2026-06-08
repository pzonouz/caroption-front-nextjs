"use client";
import { useGetInvoiceProductsGroupQuery } from "@/app/lib/api";
import { setModalOpen } from "@/app/lib/features/modals";
import { useAppDispatch, useAppSelector } from "@/app/lib/hooks";
import { Modal } from "@mui/material";
import { InsideModal } from "../Surface/ModalInside";
import { InvoiceProductsGroupForm } from "./InvoiceProductsGroupForm";

export const EditInvoiceProductsGroup = () => {
  const id = useAppSelector((state) => state?.modal?.id);
  const open = useAppSelector((state) => state?.modal?.open);
  const type = useAppSelector((state) => state?.modal?.type);
  const dispatch = useAppDispatch();
  const { data: invoiceProductsGroup } = useGetInvoiceProductsGroupQuery(id);
  return (
    <Modal
      open={Boolean(open) && type == "Edit"}
      component="div"
      onClose={() => {
        dispatch(setModalOpen(false));
      }}
    >
      <InsideModal>
        <InvoiceProductsGroupForm invoiceProductsGroup={invoiceProductsGroup} />
      </InsideModal>
    </Modal>
  );
};
