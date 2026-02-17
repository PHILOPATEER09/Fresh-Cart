import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ReactNode } from "react";
import "../styles/globals.css";
import "../styles/index.css";
import "@fortawesome/fontawesome-svg-core/styles.css";
import Navbar from "@/components/shared/navbar";
import Footer from "@/components/shared/footer";
import "../lib/fontawesome"


import { Exo } from "next/font/google";
import Providers from "@/components/providers/providers";
import { verifyToken } from "@/features/auth/server/auth.action";
import { CartState } from "@/features/cart/store/cart.slice";
import { getLoggedUserCart } from "@/features/cart/server/cart.actions";
import { WishlistState } from "@/features/wishlist/store/wishlist.slice";
import { getLoggedUserWishlist } from "@/features/wishlist/server/wishlist.actions";

const exo = Exo({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800", "900"], variable: "--font-exo" })


let defaultCartState: CartState = {
  cartId: null,
  numOfCartItems: 0,
  totalCartPrice: 0,
  products: [],
  error: null,
  isLoading: false,
}

let defaultWishlistState: WishlistState = {
  wishlistId: null,
  numOfWishlistItems: 0,
  totalWishlistPrice: 0,
  products: [],
  error: null,
  isLoading: false,
}

export default async function RootLayout({ children, }: Readonly<{ children: React.ReactNode; }>) {
  const authValues = await verifyToken()
  let cartState = defaultCartState
  let wishlistState = defaultWishlistState

  if (authValues.isAuthenticated) {
    try {
      const cartResponse = await getLoggedUserCart();
      cartState = {
        cartId: cartResponse.cartId,
        totalCartPrice: cartResponse.data.totalCartPrice,
        products: cartResponse.data.products,
        numOfCartItems: cartResponse.numOfCartItems,
        isLoading: false,
        error: null
      }

    } catch (error) {
      cartState = defaultCartState
    }

    try {
      const wishlistResponse = await getLoggedUserWishlist();
      wishlistState = {
        wishlistId: null,
        numOfWishlistItems: wishlistResponse.count,
        totalWishlistPrice: wishlistResponse.data.reduce((total, product) => total + (product.priceAfterDiscount || product.price), 0),
        products: wishlistResponse.data,
        isLoading: false,
        error: null
      }
    } catch (error) {
      wishlistState = defaultWishlistState
    }
  }




  return (
    <html lang="en">
      <body className={`${exo.variable} font-medium`}>


        <Providers preloadedState={{ auth: authValues, cart: cartState, wishlist: wishlistState }}>
          <Navbar />

          {children}

          <Footer />



        </Providers>
      </body>
    </html>
  );
}
