"use client";

import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faBox,
    faTruck,
    faMapMarkerAlt,
    faCreditCard,
    faChevronDown,
    faPhone,
    faReceipt,
    faCalendarDays,
    faHashtag,
    faChevronUp,
    faCircleCheck,
    faClock,
    faMoneyBill,
} from "@fortawesome/free-solid-svg-icons";
import { Order } from "../types/order.types";

export default function OrderCard({ orderinfo }: { orderinfo: Order }) {

    const [isOpen, setIsOpen] = useState(false);

    function getStatus() {
        if (orderinfo.isDelivered) {
            return {
                label: "Delivered",
                icon: faCircleCheck,
                colors: {
                    background: "bg-green-100",
                    text: "text-green-600",
                    border: 'border-green-300'
                }
            }
        }

        if (orderinfo.isPaid) {
            return {
                label: "On the way",
                icon: faTruck,
                colors: {
                    background: "bg-blue-100",
                    text: "text-blue-600",
                    border: 'border-blue-300'
                }
            }
        }

        return {
            label: "Processing",
            icon: faClock,
            colors: {
                background: "bg-orange-100",
                text: "text-orange-600",
                border: 'border-orange-300'
            }
        }
    }

    const status = getStatus();
const itemsCount = orderinfo.cartItems.reduce((acc, el)=> acc += el.count, 0)

    return (
        <div className="bg-white rounded-2xl border transition-all duration-300 overflow-hidden border-gray-100 shadow-sm hover:shadow-md mb-4">

            <div className="p-5 sm:p-6">
                <div className="flex gap-5">
                   
                    <div className="relative shrink-0">
                        <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-linear-to-br from-gray-50 to-white border border-gray-200 p-2 flex items-center justify-center">
                            {orderinfo.cartItems?.[0] && (
                                <img
                                    src={orderinfo.cartItems[0].product.imageCover}
                                    alt=""
                                    className="w-full h-full object-contain"
                                />
                            )}
                        </div>

                      
                        {orderinfo.cartItems?.length > 1 && (
                            <div className="absolute -top-2 -right-2 w-7 h-7 bg-gray-900 text-white text-xs font-bold rounded-full flex items-center justify-center">
                                +{orderinfo.cartItems.length - 1}
                            </div>
                        )}
                    </div>

                 
                    <div className="flex-1 min-w-0">
                     
                        <div className="flex items-start justify-between gap-3 mb-3">
                            <div>
                                <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 ${status.colors.background} rounded-lg mb-2`}>
                                    <FontAwesomeIcon icon={status.icon} className={`text-xs ${status.colors.text}`} />
                                    <span className={`text-xs font-semibold ${status.colors.text} `}>
                                        {status.label}
                                    </span>
                                </div>
                                <h3 className="font-bold text-gray-900 text-lg flex items-center gap-2">
                                    <FontAwesomeIcon icon={faHashtag} className="text-xs text-gray-400" />
                                     {orderinfo.id}
                                </h3>
                            </div>

                           
                            <div
                            className={`shrink-0 w-10 h-10 rounded-xl flex items-center justify-center ${
                                orderinfo.paymentMethodType === 'card' ? "bg-purple-100" : "bg-gray-100"
                            }`}
                            >
                            <FontAwesomeIcon
                                icon={orderinfo.paymentMethodType === 'card' ? faCreditCard : faMoneyBill}
                                className={orderinfo.paymentMethodType === 'card' ? "text-purple-600" : "text-gray-600"}
                            />
                            </div>
                        </div>

                        
                        <div className="flex flex-wrap items-center gap-3 text-sm text-gray-500 mb-4">
                            <span className="flex items-center gap-1.5">
                                    <FontAwesomeIcon icon={faCalendarDays} className="text-xs text-gray-400" />
                                {new Date(orderinfo.createdAt).toLocaleDateString("en-US", {
                                     day: "numeric",
                                    month: "short",
                                   year: "numeric"
                                                    })}
                            </span>
                            <span className="w-1 h-1 rounded-full bg-gray-300"></span>
                            <span className="flex items-center gap-1.5">
                                <FontAwesomeIcon icon={faBox} className="text-xs text-gray-400" />
                                {itemsCount}{itemsCount===1? "item" : "items"}
                            </span>
                            <span className="w-1 h-1 rounded-full bg-gray-300"></span>
                            <span className="flex items-center gap-1.5">
                                <FontAwesomeIcon icon={faMapMarkerAlt} className="text-xs text-gray-400" />
                                {orderinfo.shippingAddress?.city}
                            </span>
                        </div>

                     
                        <div className="flex items-center justify-between pt-2">
                            <div className="flex items-baseline gap-1">
                                <span className="text-xl font-bold text-gray-900">
                                    {orderinfo.totalOrderPrice}</span>
                                <span className="text-xs font-medium text-gray-500">EGP</span>
                            </div>

                            <button
                                onClick={() => setIsOpen(!isOpen)}
                                className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-xl transition-colors text-sm font-medium"
                            >
                                {isOpen ? "Close" : "Details"}
                                <FontAwesomeIcon
                                    icon={isOpen ? faChevronUp : faChevronDown}
                                    className="text-xs text-white"
                                />
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            
            <div
                className={`border-t border-gray-100 bg-gray-50/50 transition-all duration-300 ease-in-out overflow-hidden ${isOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
                    }`}
            >
                <div className="p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-3 gap-8">
                   
                    <div className="lg:col-span-2 space-y-6">
                     
                        <h4 className="flex items-center gap-2 font-bold text-gray-900 text-sm">
                            <div className="w-6 h-6 rounded bg-green-100 text-green-600 flex items-center justify-center text-xs">
                                <FontAwesomeIcon icon={faBox} />
                            </div>
                            Order Items
                        </h4>
                        <div className="space-y-3">
                    {orderinfo.cartItems.map((item) => (
                        <div key={item._id} className="flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-100">
                            <div className="w-16 h-16 rounded-xl bg-gray-50 p-2 shrink-0">
                            <img
                            src={item.product.imageCover}
                            alt={item.product.title}
                            className="w-full h-full object-contain"
                            />
                        </div>

                     
                        <div className="flex-1 min-w-0">
                            <p className="font-medium text-gray-900 truncate">{item.product.title}</p>
                            <p className="text-sm text-gray-500 mt-1">
                            <span className="font-medium text-gray-700">{item.count}</span> x {item.price.toLocaleString()} EGP
                            </p>
                        </div>

                        {/* Total Price for Item */}
                        <div className="text-right shrink-0">
                            <p className="text-lg font-bold text-gray-900">
                            {(item.count * item.price).toLocaleString()}
                            </p>
                            <p className="text-xs text-gray-400">EGP</p>
                        </div>

                        </div>
                    ))}
                    </div>

                       
                        <div>
                            <h4 className="flex items-center gap-2 font-bold text-gray-900 text-sm mb-3">
                                <div className="w-6 h-6 rounded bg-blue-100 text-blue-600 flex items-center justify-center text-xs">
                                    <FontAwesomeIcon icon={faMapMarkerAlt} />
                                </div>
                                Delivery Address
                            </h4>
                            <div className="ml-8 space-y-1">
                                <p className="text-sm font-medium text-gray-900">{orderinfo.shippingAddress.city}</p>
                                <p className="text-sm text-gray-500">{orderinfo.shippingAddress.details}</p>
                                <p className="text-sm text-gray-500 flex items-center gap-2 mt-1">
                                    <FontAwesomeIcon icon={faPhone} className="text-xs" />
                                    {orderinfo.user.phone}
                                </p>
                            </div>
                        </div>
                    </div>

                   
                    <div className="lg:col-span-1">
                        <div className="bg-blue-50/50 rounded-2xl p-4 border border-blue-100">
                            <h4 className="flex items-center gap-2 font-bold text-gray-900 text-sm mb-4">
                                <div className="w-6 h-6 rounded-full bg-blue-500 text-white flex items-center justify-center text-xs">
                                    <FontAwesomeIcon icon={faReceipt} />
                                </div>
                                Order Summary
                            </h4>
                            <div className="space-y-2 text-sm">
                                <div className="flex justify-between text-gray-500">
                                    <span>Subtotal</span>
                                    <span>{orderinfo.totalOrderPrice} EGP</span>
                                </div>
                                <div className="flex justify-between text-gray-500">
                                    <span>Shipping</span>
                                    <span>{orderinfo.shippingPrice === 0 ? "Free" : orderinfo.shippingPrice  + "EGP"} </span>
                                </div>
                                <div className="border-t border-blue-200 my-2 pt-2 flex justify-between font-bold text-gray-900 text-base">
                                    <span>Total</span>
                                    <span>{orderinfo.totalOrderPrice +orderinfo.shippingPrice} EGP</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}