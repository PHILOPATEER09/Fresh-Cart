import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { WishlistProduct, GetWishlistResponse } from "../types/wishlist.types";

export interface WishlistState {
    numOfWishlistItems: number;
    wishlistId: string | null;
    products: WishlistProduct[];
    totalWishlistPrice: number;
    isLoading: boolean;
    error: string | null;
}

const initialState: WishlistState = {
    numOfWishlistItems: 0,
    wishlistId: null,
    products: [],
    totalWishlistPrice: 0,
    isLoading: false,
    error: null,
};

const wishlistSlice = createSlice({
    name: "wishlist",
    initialState,
    reducers: {
        setWishlistInfo: function (state, action: PayloadAction<GetWishlistResponse>) {
            state.numOfWishlistItems = action.payload.count;
            state.products = action.payload.data;
            state.totalWishlistPrice = action.payload.data.reduce((total, product) => total + (product.priceAfterDiscount || product.price), 0);
        },

        clearWishlist: function (state) {
            state.wishlistId = null;
            state.numOfWishlistItems = 0;
            state.products = [];
            state.totalWishlistPrice = 0;
        },


        removeProduct: function (state, action: PayloadAction<{ id: string }>) {
            const productId = action.payload.id;
            const removedProduct = state.products.find((item) => item.id === productId);

            if (removedProduct) {
                state.products = state.products.filter((product) => product.id !== productId);
                state.numOfWishlistItems = state.products.length;
                state.totalWishlistPrice -= removedProduct.priceAfterDiscount || removedProduct.price;
            }
        }

    }
});

export const wishlistReducer = wishlistSlice.reducer
export const { setWishlistInfo, removeProduct, clearWishlist } = wishlistSlice.actions
