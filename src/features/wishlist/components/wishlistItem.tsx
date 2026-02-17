'use client'

import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrash, faCheck, faShoppingCart } from "@fortawesome/free-solid-svg-icons";
import { WishlistProduct } from "../types/wishlist.types";
import Swal from 'sweetalert2'
import { removeProductFromWishlist } from "../server/wishlist.actions";
import { toast } from "react-toastify";
import { removeProduct } from "../store/wishlist.slice";
import { useDispatch } from "react-redux";
import { addProductToCart, getLoggedUserCart } from "@/features/cart/server/cart.actions";
import { setCartInfo } from "@/features/cart/store/cart.slice";

interface WishlistItemProps {
    info: WishlistProduct;
}

export default function WishlistItem({ info }: WishlistItemProps) {

    const dispatch = useDispatch();

    const handleRemove = async () => {
        const result = await Swal.fire({
            html: `<div class="text-center py-2">
                <div class="w-16 h-16 mx-auto mb-4 rounded-full bg-red-100 flex items-center justify-center">
                    <svg class="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6" />
                    </svg>
                </div>
                <h3 class="text-xl font-bold text-gray-900 mb-2">Remove Item?</h3>
                <p class="text-gray-500 text-sm leading-relaxed">
                    Remove <span class="font-semibold text-gray-700">${info.title.slice(0, 40)}${info.title.length > 40 ? "..." : ""}</span> from your wishlist?
                </p>
            </div>`,
            showCancelButton: true,
            confirmButtonText: "Yes, Remove It",
            cancelButtonText: "Cancel",
            confirmButtonColor: "#ef4444",
            cancelButtonColor: "#d1d5db",
            reverseButtons: true,
            focusConfirm: false,
            focusCancel: false,
            customClass: {
                popup: "rounded-3xl shadow-2xl border border-gray-100",
                confirmButton: "px-6 py-2.5 font-semibold rounded-xl hover:shadow-lg transition-all",
                cancelButton: "px-6 py-2.5 font-semibold rounded-xl hover:shadow-lg transition-all"
            }
        })

        if (result.isConfirmed) {
            dispatch(removeProduct({ id: info.id }));
            const response = await removeProductFromWishlist(info.id);
            console.log(response);
            toast.success("Item removed from wishlist")
        }
    }

    const handleAddToCart = async () => {
        try {
            const response = await addProductToCart({ productId: info.id });
            console.log(response);
            if (response.status === "success") {

                toast.success(response.message);
                const cartInfo = await getLoggedUserCart()
                dispatch(setCartInfo(cartInfo))
            }

        } catch (error) {

            toast.error("failed to add product to cart");
        }
    };
    return (
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 p-4 border border-gray-100 rounded-2xl bg-white shadow-sm mb-4">

            <div className="flex flex-col items-center gap-3 shrink-0">
                <div className="relative w-24 h-28 rounded-lg overflow-hidden border border-gray-100 bg-gray-50 flex-shrink:0">
                    <Image
                        src={info.imageCover}
                        alt={info.title}
                        fill
                        className="object-cover"
                    />
                </div>
                {info.quantity > 0 && (
                    <div className="flex items-center gap-1.5 bg-emerald-500 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                        <FontAwesomeIcon icon={faCheck} className="text-[10px]" />
                        {info.quantity > 0 ? "In Stock" : "Out of Stock"}
                    </div>
                )}
            </div>

            <div className="flex flex-col flex-1 gap-1">
                <h3 className="text-lg font-bold text-gray-800">{info.title}</h3>

                <div className="flex items-center gap-2 text-xs mb-1">
                    <span className="text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md font-medium">
                        {info.category.name}
                    </span>
                    <span className="text-gray-300">•</span>
                    <span className="text-gray-400">Brand: {info.brand.name}</span>
                </div>

                <div className="text-sm mb-4">
                    {info.priceAfterDiscount ? (
                        <>
                            <span className="font-bold text-emerald-600 text-base">{info.priceAfterDiscount} EGP</span>
                            <span className="text-gray-400 line-through ml-2 text-xs">{info.price} EGP</span>
                        </>
                    ) : (
                        <span className="font-bold text-emerald-600 text-base">{info.price} EGP</span>
                    )}
                </div>

                
            </div>



            <div className="flex items-center gap-8 ml-auto w-full sm:w-auto justify-between sm:justify-end mt-4 sm:mt-0 pt-4 sm:pt-0 border-t sm:border-0 border-gray-100">

            <button
                    className="flex items-center gap-2 bg-emerald-500 text-white px-4 py-2 rounded-lg hover:bg-emerald-600 transition-colors w-fit text-sm font-semibold"
                    onClick={handleAddToCart}
                >
                    <FontAwesomeIcon icon={faShoppingCart} className="text-xs" />
                    Add to Cart
                </button>
                <button className="w-11 h-11 flex items-center justify-center bg-red-50 text-red-500 rounded-xl hover:bg-red-100 hover:text-red-600 transition-colors" onClick={handleRemove}>
                    <FontAwesomeIcon icon={faTrash} />
                </button>

            </div>

        </div>
    );
}
