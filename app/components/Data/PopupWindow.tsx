import { Button } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import RefreshIcon from "@mui/icons-material/Refresh";
import { useAppDispatch } from "@/app/lib/hooks";
import { api } from "@/app/lib/api";

export const PopupWindow = ({
  route,
  tag,
  title,
}: {
  route: string;
  tag: string;
  title: string;
}) => {
  const dispatch = useAppDispatch();
  return (
    <>
      <Button
        variant="contained"
        onClick={() => dispatch(api.util.invalidateTags([tag]))}
      >
        <RefreshIcon />
      </Button>

      <Button
        variant="contained"
        onClick={() => {
          const width = 1000;
          const height = 600;
          const left = window.screen.width / 2 - width / 2;
          const top = window.screen.height / 2 - height / 2;

          window.open(
            `${process.env.NEXT_PUBLIC_BASE_URL}admin/${route}`,
            title,
            `width=${width},height=${height},top=${top},left=${left},resizable=yes,scrollbars=yes`,
          );
        }}
      >
        <AddIcon />
      </Button>
    </>
  );
};
