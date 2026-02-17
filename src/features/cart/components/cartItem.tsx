'use client'

import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {faMinus,faPlus,faTrash,faCheck} from "@fortawesome/free-solid-svg-icons"; 
import { CartItem as CartItemType } from "../types/cart,type";
import Swal from 'sweetalert2'
import { removeProductFromCart, updateProductQuantity } from "../server/cart.actions";
import { toast } from "react-toastify";
import { removeProduct, setCartInfo } from "../store/cart.slice";
import { useDispatch } from "react-redux";
import { log } from "console";

interface CartItemProps {
    info: CartItemType;
}

export default function CartItem({ info }: CartItemProps) {



const dispatch = useDispatch();
 const handleRemove = async ()=>{
  const result = await  Swal.fire({
    html: `<div class="text-center py-2">
      <div class="w-16 h-16 mx-auto mb-4 rounded-full bg-red-100 flex items-center justify-center">
        <svg class="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6" />
        </svg>
      </div>
      <h3 class="text-xl font-bold text-gray-900 mb-2">Remove Item?</h3>
      <p class="text-gray-500 text-sm leading-relaxed">
        Remove <span class="font-semibold text-gray-700">${info.product.title.slice(0, 40)}${info.product.title.length > 40 ? "..." : ""}</span> from your cart?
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
  if(result.isConfirmed) {
    dispatch(removeProduct({id:info.product.id}));
  const response = await removeProductFromCart(info.product.id);
  console.log(response);

  toast.success("Item removed from cart")
}
}



const handleUpdate = async (newCount:number)=>{
  if(newCount < 1) return;

  try {
    const response = await updateProductQuantity(info.product.id, newCount);
dispatch(setCartInfo(response));

  } catch (error) {
console.log(error)
  }
}


    return (
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 p-4 border border-gray-100 rounded-2xl bg-white shadow-sm mb-4">

           
            <div className="flex flex-col items-center gap-3 shrink-0">
                <div className="relative w-24 h-28 rounded-lg overflow-hidden border border-gray-100 bg-gray-50 flex-shrink:0">
                    <Image
                        src={info.product.imageCover}
                        alt={info.product.title}
                        fill
                        className="object-cover"
                    />
                </div>
                {info.product.quantity > 0 && (
                    <div className="flex items-center gap-1.5 bg-emerald-500 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                        <FontAwesomeIcon icon={faCheck} className="text-[10px]" />
                        {info.product.quantity > 0 ? "In Stock" : "Out of Stock"}
                    </div>
                )}
            </div>

           
            <div className="flex flex-col flex-1 gap-1">
                <h3 className="text-lg font-bold text-gray-800">{info.product.title}</h3>

               
                <div className="flex items-center gap-2 text-xs mb-1">
                    <span className="text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md font-medium">
                        {info.product.category.name}
                    </span>
                    <span className="text-gray-300">•</span>
                    <span className="text-gray-400">Brand: {info.product.brand.name}</span>
                </div>

               
                <div className="text-sm mb-4">
                    <span className="font-bold text-emerald-600 text-base">{info.price} EGP</span>
                    <span className="text-gray-400 ml-1 text-xs">per unit</span>
                </div>

                
                <div className="flex items-center gap-3">
                    <button className="w-8 h-8 flex items-center justify-center border border-gray-200 rounded-lg text-gray-500 hover:bg-gray-200  transition-colors "disabled={info.count< 1} onClick={()=>handleUpdate(info.count - 1)}>
                        <FontAwesomeIcon icon={faMinus} className="text-xs" />
                    </button>

                    <span className="font-bold text-gray-900 w-4 text-center text-sm">
                        {info.count}
                    </span>

                    <button className="w-8 h-8 flex items-center justify-center bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-colors shadow-sm" disabled={info.count>=info.product.quantity} onClick={()=>handleUpdate(info.count + 1)}>
                        <FontAwesomeIcon icon={faPlus} className="text-xs" />
                    </button>
                </div>
            </div>

            <div className="flex items-center gap-6 ml-auto w-full sm:w-auto justify-between sm:justify-end mt-4 sm:mt-0 pt-4 sm:pt-0 border-t sm:border-0 border-gray-100">

                <div className="flex flex-col items-end">
                    <span className="text-[11px] font-medium text-gray-400 mb-0.5 uppercase tracking-wide">
                        Total
                    </span>
                    <div className="flex items-baseline gap-1">
                        <span className="text-2xl font-bold text-gray-900">{info.price * info.count}</span>
                        <span className="text-sm font-semibold text-gray-400">EGP</span>
                    </div>
                </div>

                <button className="w-11 h-11 flex items-center justify-center bg-red-50 text-red-500 rounded-xl hover:bg-red-100 hover:text-red-600 transition-colors" onClick={handleRemove}>
                    <FontAwesomeIcon icon={faTrash} />
                </button>

            </div>

        </div>
    );
}