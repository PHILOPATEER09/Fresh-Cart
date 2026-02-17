"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faArrowRotateLeft,
    faCartShopping,
    faMinus,
    faPlus,
    faShareNodes,
    faTruckFast,
    faBolt,
    faShieldHalved,
} from "@fortawesome/free-solid-svg-icons";
import { faHeart } from "@fortawesome/free-regular-svg-icons";
import { Product } from "../../types/products.types";
import Rating from "@/components/ui/rating";
import ImageGallery from "react-image-gallery";
import "react-image-gallery/styles/image-gallery.css";
import { addProductToCart, getLoggedUserCart } from "@/features/cart/server/cart.actions";
import { toast } from "react-toastify";
import { setCartInfo } from "@/features/cart/store/cart.slice";
import { useAppDispatch } from "@/store/store";
import { addProductToWishlist } from "@/features/wishlist/server/wishlist.actions";


export default function ProductInfo({ product }: { product: Product }) {
    const {
        id,
        title,
        description,
        images,
        ratingsAverage,
        ratingsQuantity,
        price,
        priceAfterDiscount,
        quantity,
        category,
        brand,
    } = product;
    const dispatch = useAppDispatch()

    const [activeImage, setActiveImage] = useState(images[0]);

    const onSale = priceAfterDiscount ? priceAfterDiscount < price : false;
    const discountPercentage = priceAfterDiscount
        ? Math.round(((price - priceAfterDiscount) / price) * 100)
        : 0;

    const isLowStock = quantity > 0 && quantity < 10;

    

    const handleAddToCart = async () => {
        try {
            const response = await addProductToCart({ productId: id });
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


    return (
        <section id="product-detail" className="py-6">
            <div className="container mx-auto px-4">
                <div className="flex flex-col lg:flex-row gap-8">


                    <div id="product-images" className="lg:w-1/4">
                        <div className="bg-white rounded-xl shadow-sm p-4 sticky top-4">
                            <ImageGallery items={images.map((image) => {
                                return {
                                    original: image,
                                    thumbnail: image
                                }
                            })} />
                        </div>
                    </div>


                    <div id="product-info" className="lg:w-3/4">
                        <div className="bg-white rounded-2xl p-6 md:p-8">


                            <div className="flex flex-wrap gap-2 mb-4">
                                <span className="bg-emerald-50 text-emerald-600 text-xs font-semibold px-3 py-1 rounded-full border border-emerald-100">
                                    {category.name}
                                </span>
                                <span className="bg-gray-50 text-gray-500 text-xs font-semibold px-3 py-1 rounded-full border border-gray-100">
                                    {brand.name}
                                </span>
                            </div>

                            <h1 className="text-3xl font-bold text-gray-900 mb-2">
                                {title}
                            </h1>

                            <div className="flex items-center gap-2 mb-6 text-sm">
                                <div className="text-yellow-400">
                                    <Rating rating={ratingsAverage} />
                                </div>
                                <span className="text-gray-500 font-medium">
                                    {ratingsAverage} ({ratingsQuantity} reviews)
                                </span>
                            </div>

                            <div className="flex items-center gap-3 mb-6">
                                <span className="text-4xl font-bold text-gray-900">
                                    {priceAfterDiscount || price} EGP
                                </span>
                                {onSale && (
                                    <>
                                        <span className="text-xl text-gray-400 line-through font-medium">
                                            {price} EGP
                                        </span>
                                        <span className="bg-red-500 text-white text-sm font-bold px-2 py-1 rounded-md">
                                            Save {discountPercentage}%
                                        </span>
                                    </>
                                )}
                            </div>

                            <p className="text-gray-600 mb-8 leading-relaxed">
                                {description}
                            </p>


                            <div className="mb-8">
                                <div className="flex items-center gap-2 mb-6">
                                    {quantity > 0 ? (
                                        <span
                                            className={`flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-full bg-green-50 text-green-700`}
                                        >
                                            <span
                                                className={`w-2 h-2 rounded-full ${isLowStock ? "bg-yellow-600" : "bg-green-500"}`}
                                            ></span>
                                            {isLowStock
                                                ? `Only ${quantity} left - Order soon!`
                                                : "In Stock"}
                                        </span>
                                    ) : (
                                        <span className="flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-full bg-red-50 text-red-700">
                                            <span className="w-2 h-2 rounded-full bg-red-500"></span>
                                            Out of Stock
                                        </span>
                                    )}
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden w-32">
                                        <button className="w-10 h-10 bg-gray-50 hover:bg-gray-100 flex items-center justify-center transition-colors">
                                            <FontAwesomeIcon
                                                icon={faMinus}
                                                className="text-gray-500 text-sm"
                                            />
                                        </button>
                                        <input
                                            type="number"
                                            defaultValue={1}
                                            className="w-full h-10 text-center border-none focus:ring-0 text-gray-800 font-bold"
                                        />
                                        <button className="w-10 h-10 bg-gray-50 hover:bg-gray-100 flex items-center justify-center transition-colors">
                                            <FontAwesomeIcon
                                                icon={faPlus}
                                                className="text-gray-500 text-sm"
                                            />
                                        </button>
                                    </div>
                                    <span className="text-gray-400 text-sm">
                                        {quantity} available
                                    </span>
                                </div>
                            </div>

                            <div className="border-t border-gray-100 pt-6 mb-6 flex items-center justify-between">
                                <span className="text-gray-600 font-medium">Total Price:</span>
                                <span className="text-2xl font-bold text-emerald-500">
                                    {priceAfterDiscount || price} EGP
                                </span>
                            </div>

                            <div className="flex flex-col sm:flex-row gap-4 mb-6">
                                <button className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white py-3.5 px-6 rounded-lg font-bold shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer " onClick={handleAddToCart}>
                                    <FontAwesomeIcon icon={faCartShopping} />
                                    Add to Cart
                                </button>
                                <button className="flex-1 bg-gray-900 hover:bg-black text-white py-3.5 px-6 rounded-lg font-bold shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer">
                                    <FontAwesomeIcon icon={faBolt} />
                                    Buy Now
                                </button>
                            </div>

                            <div className="flex items-center gap-3 mb-10">
                                <button className="flex-1 border border-gray-200 hover:border-emerald-500 hover:text-emerald-500 text-gray-600 py-3 rounded-lg font-medium transition-colors flex items-center justify-center gap-2 cursor-pointer" onClick={() => handleAddWishlist(id)}>
                                    <FontAwesomeIcon icon={faHeart} />
                                    Add to Wishlist
                                </button>
                                <button className="w-14 h-[50px] border border-gray-200 hover:border-emerald-500 hover:text-emerald-500 text-gray-600 rounded-lg flex items-center justify-center transition-colors cursor-pointer">
                                    <FontAwesomeIcon icon={faShareNodes} />
                                </button>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-gray-100">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-500">
                                        <FontAwesomeIcon icon={faTruckFast} />
                                    </div>
                                    <div>
                                        <h6 className="font-bold text-gray-800 text-sm">
                                            Free Delivery
                                        </h6>
                                        <p className="text-xs text-gray-500">Orders over $50</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-500">
                                        <FontAwesomeIcon icon={faArrowRotateLeft} />
                                    </div>
                                    <div>
                                        <h6 className="font-bold text-gray-800 text-sm">
                                            30 Days Return
                                        </h6>
                                        <p className="text-xs text-gray-500">Money back</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-500">
                                        <FontAwesomeIcon icon={faShieldHalved} />
                                    </div>
                                    <div>
                                        <h6 className="font-bold text-gray-800 text-sm">
                                            Secure Payment
                                        </h6>
                                        <p className="text-xs text-gray-500">100% Protected</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}