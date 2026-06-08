"use client";

import { setUser, setIsLoaded } from "@/app/lib/features/auth";
import { useAppDispatch } from "@/app/lib/hooks";
import { useEffect } from "react";

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/auth/me`, {})
      .then((res) => res.json())
      .then((data) => {
        dispatch(setUser(data || null));
        dispatch(setIsLoaded(true));
      })
      .catch(() => {
        dispatch(setUser(null));
        dispatch(setIsLoaded(true));
      });
  }, []);

  return <>{children}</>;
};
