import { createSlice, PayloadAction } from "@reduxjs/toolkit";

type User = {
    id?: string,
    name: string,
    email: string,
    role: string

};

export type AuthState = {
    isAuthenticated: boolean;
    userInfo: null | User;
};

export const initialState: AuthState = {
    isAuthenticated: false,
    userInfo: null,
};

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        setAuthInfo: function (state, action: PayloadAction<AuthState>) {
            state.isAuthenticated = action.payload.isAuthenticated;
            state.userInfo = action.payload.userInfo;
        },
        logout: function (state) {
            state.isAuthenticated = false;
            state.userInfo = null;
        }
    },
});

export const authReducer = authSlice.reducer;
export const { setAuthInfo, logout } = authSlice.actions