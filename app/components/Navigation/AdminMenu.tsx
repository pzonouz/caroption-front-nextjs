"use client";
import {
  Box,
  Button,
  IconButton,
  Menu,
  Modal,
  Typography,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import React, { useEffect, useState } from "react";
import RTLNestedMenu from "./RTLNestedMenu";
import { useAppSelector } from "@/app/lib/hooks";
import { useRouter } from "next/navigation";
import Link from "next/link";

const AdminMenu = ({ AdminMenu }: { AdminMenu: any[] }) => {
  const [anchorEl, setAnchorEl] = React.useState<HTMLButtonElement | null>(
    null,
  );
  const open = Boolean(anchorEl);
  const router = useRouter();
  const user = useAppSelector((state) => state?.auth.user);
  const authIsLoaded = useAppSelector((state) => state?.auth.isLoaded);
  const [modalOpen, setModalOpen] = useState(false);
  useEffect(() => {
    if (!authIsLoaded) return;
    if (user === null) {
      router.push("/auth/signin");
    }
  }, [user, authIsLoaded]);

  return (
    <>
      <IconButton
        sx={{ color: "white" }}
        onClick={(e: React.MouseEvent<HTMLButtonElement>) => {
          setAnchorEl(e.currentTarget);
        }}
      >
        <MenuIcon />
      </IconButton>

      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={() => setAnchorEl(null)}
        slotProps={{
          paper: {
            sx: {
              direction: "rtl",
              width: "12rem",
            },
          },
        }}
      >
        <Link className="text-white pb-2" href={"/admin/profile"}>
          <Box className="bg-slate-800 w-full text-center p-2 rounded-xl">
            {user?.email}
          </Box>
        </Link>
        <RTLNestedMenu
          items={AdminMenu}
          parentClose={() => setAnchorEl(null)}
        />
        <Box
          onClick={() => setModalOpen(true)}
          className=" text-end px-4 py-2 hover:cursor-pointer hover:bg-red-500 hover:text-white"
        >
          خروج
        </Box>
        <Modal open={modalOpen} onClose={() => setModalOpen(false)}>
          <Box className="bg-white fixed min-w-lg flex flex-col gap-4 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-6">
            <Typography>آیا خارج میشوید؟</Typography>
            <Box className="flex gap-2 align-center justify-between">
              <Button
                variant="contained"
                color="error"
                onClick={() => {
                  fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/auth/signout`)
                    .then(() => {
                      router.push("auth/signin");
                    })
                    .catch((err) => {
                      alert(err);
                    });
                }}
              >
                بله
              </Button>
              <Button
                onClick={() => setModalOpen(false)}
                variant="contained"
                color="info"
              >
                خیر
              </Button>
            </Box>
          </Box>
        </Modal>
      </Menu>
    </>
  );
};

export default AdminMenu;
