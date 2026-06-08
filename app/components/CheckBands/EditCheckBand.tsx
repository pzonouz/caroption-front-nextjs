"use client";
import { useGetCheckBandQuery } from "@/app/lib/api";
import { setModalId, setModalOpen } from "@/app/lib/features/modals";
import { useAppDispatch, useAppSelector } from "@/app/lib/hooks";
import { Modal } from "@mui/material";
import { InsideModal } from "../Surface/ModalInside";
import { CheckBandForm } from "./CheckBandForm";

export const EditCheckBand = () => {
  const id = useAppSelector((state) => state?.modal?.id);
  const open = useAppSelector((state) => state?.modal?.open);
  const type = useAppSelector((state) => state?.modal?.type);
  const dispatch = useAppDispatch();
  const { data: checkBand } = useGetCheckBandQuery(id);
  return (
    <Modal
      open={Boolean(open) && type == "Edit"}
      component="div"
      onClose={() => {
        dispatch(setModalOpen(false));
        dispatch(setModalId(""));
      }}
    >
      <InsideModal>
        <CheckBandForm checkBand={checkBand} />
      </InsideModal>
    </Modal>
  );
};
