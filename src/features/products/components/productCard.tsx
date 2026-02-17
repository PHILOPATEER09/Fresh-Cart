'use client'

import { faEye, faHeart } from "@fortawesome/free-regular-svg-icons";
import { faArrowsRotate, faPlus, faStar } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
import { Product } from "../types/products.types";
import Rating from "@/components/ui/rating";
import { addProductToCart, getLoggedUserCart } from "@/features/cart/server/cart.actions";
import { toast } from "react-toastify";
import { setCartInfo } from "@/features/cart/store/cart.slice";
import { useAppDispatch } from "@/store/store";
import { useRouter } from "next/navigation";
import { addProductToWishlist } from "@/features/wishlist/server/wishlist.actions";

export default function ProductCard({ info }: { info: Product }) {
    const { id,
        category,
        title,
        imageCover,
        ratingsAverage,
        ratingsQuantity,
        price,
        priceAfterDiscount,
    } = info;


    const dispatch = useAppDispatch()
    const router = useRouter()

    const onSale = priceAfterDiscount ? priceAfterDiscount < price : false;
    const discountPercentage = priceAfterDiscount
        ? Math.round(((price - priceAfterDiscount) / price) * 100)
        : 0;



    const handleAddToCart = async (e: React.MouseEvent) => {
        e.stopPropagation(); 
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

    const handleProductClick = () => {
        console.log(id);
        router.push(`/products/${id}`);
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
        <div
            id="product-card"
            className="group bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition relative"
        >
            <div className="relative">
                <img
                    className="w-full h-60 object-contain bg-white"
                    src={imageCover}
                    alt={title}
                />


                <div className="absolute top-3 left-3">
                    {
                        onSale && (
                            <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
                                -{discountPercentage}%
                            </span>
                        )
                    }
                </div>


                <div className="absolute top-3 right-3 flex flex-col space-y-2 opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <button className="bg-white h-8 w-8 rounded-full flex items-center justify-center text-gray-600 hover:text-emerald-600 hover:shadow-sm border border-gray-100 cursor-pointer">
                        <FontAwesomeIcon icon={faHeart} onClick={() => handleAddWishlist(id)} />
                    </button>
                    <button className="bg-white h-8 w-8 rounded-full flex items-center justify-center text-gray-600 hover:text-emerald-600 hover:shadow-sm border border-gray-100 cursor-pointer">
                        <FontAwesomeIcon icon={faArrowsRotate} />
                    </button>
                    <Link
                        href={`/products/${id}`}
                        className="bg-white h-8 w-8 rounded-full flex items-center justify-center text-gray-600 hover:text-emerald-600 hover:shadow-sm border border-gray-100 cursor-pointer"
                    >
                        <FontAwesomeIcon icon={faEye} />
                    </Link>
                </div>
            </div>


            <div className="p-4 cursor-pointer" onClick={handleProductClick}>

                <span className="text-xs text-gray-500 mb-1 block">
                    {category.name}
                </span>


                <h3 className="font-semibold text-gray-800 text-base truncate mb-2">
                    {title}
                </h3>


                <div className="flex items-center gap-1 mb-3">
                    <div className="flex text-yellow-400 text-sm">
                        <Rating rating={ratingsAverage} />
                    </div>
                    <span className="text-xs text-gray-500 ml-1"> {ratingsAverage} ({ratingsQuantity})</span>
                </div>


                <div className="flex items-center justify-between mt-auto">
                    <div className="flex flex-col">

                        <div className="flex items-center gap-2">
                            <span className="font-bold text-emerald-600 text-lg">
                                {priceAfterDiscount || price} EGP
                            </span>
                            {onSale &&
                                <span className="text-sm text-gray-500 line-through">{price} EGP
                                </span>
                            }
                        </div>
                    </div>


                    <button className="w-10 h-10 rounded-full bg-emerald-500 text-white flex items-center justify-center hover:bg-emerald-600 transition-colors shadow-sm cursor-pointer" onClick={handleAddToCart}>
                        <FontAwesomeIcon icon={faPlus} />
                    </button>
                </div>
            </div>
        </div>
    );
}