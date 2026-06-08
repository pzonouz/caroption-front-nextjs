"use client";

import { Button } from "@mui/material";

export const CloseWindowsButtonWithPopup = ({
  popupAddress,
}: {
  popupAddress: string;
}) => (
  <Button
    variant="contained"
    onClick={() => {
      const width = 800;
      const height = 600;
      const left = window.screen.width / 2 - width / 2;
      const top = window.screen.height / 2 - height / 2;

      window.open(
        `${popupAddress}`,
        "_blank",
        `width=${width},height=${height},top=${top},left=${left},resizable=yes,scrollbars=yes`,
      );
      window.close();
    }}
  >
    تایید
  </Button>
);
