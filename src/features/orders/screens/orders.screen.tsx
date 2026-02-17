'use client'

import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBox, faBagShopping, faBoxOpen, faShoppingBag } from "@fortawesome/free-solid-svg-icons";
import { getUserOrders } from "../server/orders.actions";
import OrderCard from "../components/orderCard";
import { useAppSelector } from "@/store/store";
import { useEffect, useState } from "react";
import { OrdersResponse } from "../types/order.types";


export default function OrdersScreen() {

  const { userInfo } = useAppSelector((state) => state.auth);
 
  const [orders, setOrders] = useState<OrdersResponse | []>([]); 
  const [isLoading, setIsLoading] = useState(true);

  
  if (!userInfo) {
    return null; 
  }

  useEffect(() => {
    const fetchOrders = async () => {
    
      if (userInfo.id) {
          try {
            const response = await getUserOrders({ id: userInfo.id! });
            setOrders(response || []);
          } catch (error) {
            console.error(error);
          } finally {
            setIsLoading(false);
          }
      }
    };

    fetchOrders();
  }, [userInfo]);

 
  if (!orders || orders.length === 0) {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="max-w-sm text-center">
        <div className="w-24 h-24 rounded-2xl bg-gray-100 flex items-center justify-center mx-auto mb-6">
          <FontAwesomeIcon icon={faBoxOpen} className="text-4xl text-gray-400" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">No orders yet</h2>
        <p className="text-gray-500 mb-8 text-sm leading-relaxed">
          When you place orders, they'll appear here<br />so you can track them.
        </p>
        <Link
          href="/"
          className="inline-flex items-center justify-center gap-2 bg-primary-600 hover:bg-primary-700 text-white py-3.5 px-6 rounded-xl transition-colors font-semibold"
        >
          <FontAwesomeIcon icon={faShoppingBag} />
          Start Shopping
        </Link>
      </div>
    </div>
  );
}

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
  
        <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
          <Link href="/" className="hover:text-green-600 transition">
            Home
          </Link>
          <span className="text-gray-300">/</span>
          <span className="text-gray-900 font-medium">My Orders</span>
        </nav>


        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
       
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-green-500 flex items-center justify-center shadow-lg shadow-green-100">
              <FontAwesomeIcon icon={faBox} className="text-2xl text-white" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
                My Orders
              </h1>
              <p className="text-gray-500 text-sm mt-0.5">
                Check the status of {orders.length} {" "}
                {orders.length === 1 ? "order" : "orders"}
              </p>
            </div>
          </div>

          <Link
            href="/"
            className="flex items-center gap-2 text-green-600 hover:text-green-700 font-medium transition-colors">
            <FontAwesomeIcon icon={faBagShopping} className="text-sm" />
            <span>Continue Shopping</span>
          </Link>
        </div>
      </div>

      <div className="space-y-4">
   
        {Array.isArray(orders) && orders.map((order: any) => (
             <OrderCard key={order.id || order._id} orderinfo={order} />
        ))}
      </div>
    </div>
  );
}