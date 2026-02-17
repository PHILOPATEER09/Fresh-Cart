'use client'

import { faHeart, faShoppingCart, faTrash } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import { GetWishlistResponse } from "../types/wishlist.types";
import WishlistItem from "../components/wishlistItem";
import CartSummary from "@/features/cart/components/cartSummary";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/store/store";
import { removeProduct, setWishlistInfo } from "../store/wishlist.slice";
import { useEffect } from "react";
import { removeProductFromWishlist, addProductToWishlist } from "../server/wishlist.actions";
import { toast } from "react-toastify";
import Link from "next/link";

interface WishlistScreenProps {
    wishlistData: GetWishlistResponse;
}

export default function WishlistScreen({ wishlistData }: WishlistScreenProps) {
    const dispatch = useDispatch();
    const wishlistState = useSelector((state: RootState) => state.wishlist);



    const handleClearAll = async () => {

        for (const product of products) {
            dispatch(removeProduct({ id: product.id }));
            await removeProductFromWishlist(product.id);
        }
        toast.success("All items removed from wishlist")
    }

    const handleAddWishlist = async (productId: string) => {
        try {
            const response = await addProductToWishlist({ productId });
            toast.success("Product added to wishlist successfully");
            return response;
        } catch (error) {
            toast.error("Failed to add product to wishlist");
            console.error(error);
        }
    }




    useEffect(() => {
        dispatch(setWishlistInfo(wishlistData));
    }, [dispatch, wishlistData]);

    const products = wishlistState.products;
    return (
        <div className="bg-gray-50 min-h-screen py-8">
            <div className="container-fluid mx-auto px-4">

                <div className="mb-8">
                    <nav className="flex items-center gap-2 text-sm text-gray-500 mb-4">
                        <Link href="/" className="hover:text-green-600 transition">
                            Home
                        </Link>
                        <span>/</span>
                        <span className="text-gray-900 font-medium">My Wishlist</span>
                    </nav>

                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
                                <span className="bg-pink-50 w-12 h-12 rounded-xl flex items-center justify-center text-pink-500">
                                    <FontAwesomeIcon icon={faHeart} />
                                </span>
                                My Wishlist
                            </h1>
                            <p className="text-gray-500 mt-2">
                                You have <span className="font-semibold text-emerald-600">{wishlistState.numOfWishlistItems} items</span> in your wishlist
                            </p>
                        </div>
                    </div>
                </div>

                <div className="row g-4">

                    <div className="col-lg-8">
                        <div className="space-y-4">
                            {products.map((product: any) => <WishlistItem key={product._id} info={product} />)}
                        </div>


                        <div className="mt-6 pt-6 border-t border-gray-200 flex items-center justify-between">
                            <Link
                                href="/"
                                className="text-emerald-600 hover:text-emerald-700 font-medium text-sm flex items-center gap-2"
                            >
                                <span>&larr;</span> Continue Shopping
                            </Link>

                            <button className="group flex items-center gap-2 text-sm text-gray-400 hover:text-red-500 transition-colors" onClick={handleClearAll}>
                                <FontAwesomeIcon
                                    icon={faTrash}
                                    className="text-xs group-hover:scale-110 transition-transform"
                                />
                                <span>Clear all items</span>
                            </button>
                        </div>
                    </div>


                    

                </div>
            </div>
        </div>
    );
}