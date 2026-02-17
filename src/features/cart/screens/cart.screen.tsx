'use client'

import { faShoppingCart, faTrash } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
import CartItem from "../components/cartItem";
import { CartResponse } from "../types/cart,type";
import CartSummary from "../components/cartSummary";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/store/store";
import { removeProduct, setCartInfo } from "../store/cart.slice";
import { useEffect } from "react";
import { removeProductFromCart } from "../server/cart.actions";
import { toast } from "react-toastify";
import Swal from "sweetalert2";

interface CartScreenProps {
  cartData: CartResponse;
}

export default function CartScreen({ cartData }: CartScreenProps) {
  const dispatch = useDispatch();
  const cartState = useSelector((state: RootState) => state.cart);



  const handleClearAll = async () => {
   
    for (const product of products) {
      dispatch(removeProduct({ id: product.product.id }));
      await removeProductFromCart(product.product.id);
    }
    toast.success("All items removed from cart")
  }



  useEffect(() => {
    dispatch(setCartInfo(cartData));
  }, [dispatch, cartData]);

  const products = cartState.products;
  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="container mx-auto px-4">

        <div className="mb-8">
          <nav className="flex items-center gap-2 text-sm text-gray-500 mb-4">
            <Link href="/" className="hover:text-green-600 transition">
              Home
            </Link>
            <span>/</span>
            <span className="text-gray-900 font-medium">Shopping Cart</span>
          </nav>

          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
                <span className="bg-emerald-50 w-12 h-12 rounded-xl flex items-center justify-center text-emerald-500">
                  <FontAwesomeIcon icon={faShoppingCart} />
                </span>
                Shopping Cart
              </h1>
              <p className="text-gray-500 mt-2">
                You have <span className="font-semibold text-emerald-600">{cartState.numOfCartItems} items</span> in your cart
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">

          <div className="lg:col-span-2">
            <div className="space-y-4">
              {products.map((product: any) => <CartItem key={product._id} info={product} />)}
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


          <div className="lg:col-span-1">
            <CartSummary
              totalCartPrice={cartState.totalCartPrice}
              numOfCartItems={cartState.numOfCartItems}
            />
          </div>

        </div>
      </div>
    </div>
  );
}