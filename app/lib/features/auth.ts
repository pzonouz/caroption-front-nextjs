import { User } from "@/app/schemas";
import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

export interface Auth {
  user: User | null;
  isLoaded: boolean;
}

const initialState: Auth = {
  user: null,
  isLoaded: false,
};

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<User | null>) => {
      state.user = action.payload;
      state.isLoaded = true;
    },
    setIsLoaded(state, action) {
      state.isLoaded = action.payload;
    },
  },
});

export const { setUser, setIsLoaded } = authSlice.actions;

export default authSlice.reducer;
