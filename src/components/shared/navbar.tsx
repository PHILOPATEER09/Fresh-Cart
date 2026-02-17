'use client';

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleDown, faArrowRightFromBracket, faBars, faCartShopping, faPhone, faUserPlus, faMagnifyingGlass, faPerson, faPersonDress, faBabyCarriage, faKitMedical, faBolt, faEllipsis, faXmark, faBox } from "@fortawesome/free-solid-svg-icons";
import { faAddressCard, faEnvelope, faHeart, faUser } from "@fortawesome/free-regular-svg-icons";

import Link from "next/link";
import { usePathname } from "next/navigation";
import freshcartlogo from "../../../public/freshcart-logo.svg";
import Image from "next/image";
import { useState } from "react";
import { useSelector } from "react-redux";
import { AppState } from "@/store/store";
import useLogout from "@/features/auth/hooks/useLogout";


export default function Navbar() {
  const { logout } = useLogout()
  const pathname = usePathname();

  const { numOfCartItems } = useSelector((appState: AppState) => appState.cart)
  const { numOfWishlistItems } = useSelector((appState: AppState) => appState.wishlist)

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(href + "/");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  function toggleMenu() {
    setIsMenuOpen(!isMenuOpen);
  }

  const { isAuthenticated } = useSelector((appState: AppState) => appState.auth)

  return (
    <header>

      {/* ================= Top Navbar ================= */}
      <div className="container">
        <div className=" hidden lg:flex text-sm flex py-2 items-center  justify-between  border-b border-b-gray-400/30 ">
          <ul className="flex  gap-5 items-center *:flex *:gap-2 *:items-center">
            <li>
              <FontAwesomeIcon icon={faPhone} />
              <a href="tel:+18001234567">+1 (800) 123-4567</a>
            </li>

            <li>
              <FontAwesomeIcon icon={faEnvelope} />
              <a href="mailto:route@freshcart.com">
                route@freshcart.com
              </a>
            </li>
          </ul>

          <ul className="flex gap-5 items-center">
            <li><Link href="/orders">Orders</Link></li>
            <li><Link href="/about">About</Link></li>
            <li><Link href="/contact">Contact</Link></li>

            <li>
              <select className="cursor-pointer">
                <option>EGP</option>
                <option>SAR</option>
                <option>GBP</option>
              </select>
            </li>

            <li>
              <select className="cursor-pointer">
                <option>Arabic</option>
                <option>EN</option>
              </select>
            </li>
          </ul>
        </div>

        {/* ================= Main Navbar ================= */}
        <nav className="flex items-center justify-between py-6">
          <h1 className="flex items-center justify-between">
            <Link href="/">
              <Image src={freshcartlogo} alt="Fresh Cart Logo" />

            </Link>
          </h1>

          <div className=" hidden lg:block  search-bar  relative" >
            <input type="text" className="form-control min-w-96" placeholder="Search For Products" />
            <FontAwesomeIcon icon={faMagnifyingGlass} className="absolute right-2 top-1/2 -translate-1/2" />
          </div>

          <ul className=" hidden lg:flex  flex gap-8 items-center">
            <li>
              <Link
                href="/wishlist"
                className={isActive("/wishlist") ? "text-green-600 font-semibold   flex flex-col items-center  gap-2 " : "flex flex-col items-center   gap-2  hover:text-green-500 transition-colors duration-200"}>
                <div className="relative">
                  <FontAwesomeIcon className="text-xl" icon={faHeart} />
                  <span className="absolute right-0 top-0 -translate-y-1/2 flex justify-center items-center  size-5 rounded-full bg-pink-500 text-white text-sm ">{numOfWishlistItems}</span>
                </div>
                <span className="text-sm">Wishlist</span>
              </Link>
            </li>

            <li>
              <Link
                href="/cart"
                className={isActive("/cart") ? "text-green-600 font-semibold  flex flex-col items-center gap-2" : "flex flex-col items-center  gap-2 hover:text-green-500 transition-colors duration-200"}>
                <div className="relative">
                  <FontAwesomeIcon icon={faCartShopping} className="text-2xl" />
                  <span className="absolute right-0 top-0 -translate-y-1/2 flex justify-center items-center  size-5 rounded-full bg-green-500 text-white text-sm ">{numOfCartItems}</span>
                </div>
                <span className="text-sm">Cart</span>
              </Link>
            </li>

            <li>
              <Link
                href="/account"
                className={isActive("/account") ? "text-green-600 font-semibold  flex flex-col items-center gap-2" : "flex flex-col items-center gap-2 hover:text-green-500 transition-colors duration-200 "}>
                <FontAwesomeIcon className="text-xl" icon={faUser} />
                <span className="text-sm">Account</span>
              </Link>
            </li>


            {isAuthenticated ? <li className="flex flex-col  items-center  gap-2 hover:text-green-500 transition-colors duration-200 cursor-pointer " onClick={logout}>
              <FontAwesomeIcon className="text-xl" icon={faArrowRightFromBracket} />
              <span className="text-sm">Logout</span>
            </li> :
              <>
                <li>
                  <Link
                    href="/signup"
                    className={isActive("/signup") ? "text-green-600 font-semibold  flex flex-col items-center  gap-2" : "flex flex-col items-center gap-2 hover:text-green-500 transition-colors duration-200"}>
                    <FontAwesomeIcon className="text-xl" icon={faUserPlus} />
                    <span className="text-sm">Sign Up</span>
                  </Link>
                </li>

                <li>
                  <Link
                    href="/login"
                    className={isActive("/login") ? "text-green-600 font-semibold flex flex-col items-center gap-2 " : "flex flex-col items-center gap-2  hover:text-green-500 transition-colors duration-200"}
                  >
                    <FontAwesomeIcon className="text-xl" icon={faAddressCard} />
                    <span className="text-sm">Login</span>
                  </Link>
                </li>
              </>

            }




          </ul>

          <button className="lg:hidden btn bg-green-500 text-white text-3xl " onClick={toggleMenu}>
            {isMenuOpen ? <FontAwesomeIcon icon={faXmark} /> : <FontAwesomeIcon icon={faBars} />}
          </button>
        </nav>

      </div>

      {/* ================= Category Navigation ================= */}
      <nav className=" hidden lg:block bg-gray-100 py-4">
        <div className="container flex gap-8 items-center  py-3 ">

          <div className="relative group">
            <button className="btn flex gap-3 items-center bg-green-600 text-white font-bold hover:bg-green-700 ">
              <FontAwesomeIcon icon={faBars} />
              <span>All Categories</span>
              <FontAwesomeIcon icon={faAngleDown} />
            </button>

            <menu className=" hidden absolute group-hover:block top-10 bg-white shadow *:py-3 *:px-3 *:hover:bg-gray-100 rounded-lg  divide-y divide-gray-200/50">
              <li>
                <Link href={`/mens`} className={`flex gap-2 items-center`}  >
                  <FontAwesomeIcon className={`text-green-500 text-xl`} fixedWidth icon={faPerson} />
                  <span>Men's Fashion</span>
                </Link>
              </li>

              <li>
                <Link href={`/women's`} className={`flex gap-2 items-center`} >
                  <FontAwesomeIcon className={`text-green-500 text-xl`} fixedWidth icon={faPersonDress} />
                  <span>Women's Fashion</span>
                </Link>
              </li>


              <li>
                <Link href={`/kids`} className={`flex gap-2 items-center`} >
                  <FontAwesomeIcon className={`text-green-500 text-xl`} fixedWidth icon={faBabyCarriage} />
                  <span>Baby & Kids</span>
                </Link>
              </li>

              <li>
                <Link href={`/beauty-health`} className={`flex gap-2 items-center`}>
                  <FontAwesomeIcon className={`text-green-500 text-xl`} fixedWidth icon={faKitMedical} />
                  <span>Beauty & Health</span>
                </Link>
              </li>


              <li>
                <Link href={`/electronics`} className={`flex gap-2 items-center`} >
                  <FontAwesomeIcon className={`text-green-500 text-xl`} fixedWidth icon={faBolt} />
                  <span>Electronics</span>
                </Link>
              </li>


              <li>
                <Link href={`/all-categories`} className={`flex gap-2 items-center`} >
                  <FontAwesomeIcon className={`text-green-500 text-xl`} fixedWidth icon={faEllipsis} />
                  <span>View All Categories</span>
                </Link>
              </li>


            </menu>



          </div>


          <ul className="flex items-center gap-5 ">
            <li><Link href="/" className={isActive("/") ? "text-green-600 font-semibold" : ""}>Home</Link></li>
            <li><Link href="/recently-added" className={isActive("/recently-added") ? "text-green-600 font-semibold" : ""}>Recently Added</Link></li>
            <li><Link href="/featured-products" className={isActive("/featured-products") ? "text-green-600 font-semibold" : ""}>Featured Products</Link></li>
            <li><Link href="/offers" className={isActive("/offers") ? "text-green-600 font-semibold" : ""}>Offers</Link></li>
            <li><Link href="/brands" className={isActive("/brands") ? "text-green-600 font-semibold" : ""}>Brands</Link></li>
          </ul>
        </div>
      </nav>


      {/* Menu Button  */}
      {isMenuOpen && <>

        <div className="  background fixed cursor-pointer  z-30  inset-0 bg-black/50  " onClick={toggleMenu}></div>
        <div className=" offcanves fixed z-40 top-0 left-0 w-80 h-full bg-white p-6 space-y-6  animate-slide-in ">
          <div className="flex justify-between items-center rounded-full">
            <Image src={freshcartlogo} alt="Fresh Cart Logo" />
            <button className="btn cursor-pointer" onClick={toggleMenu}>
              <FontAwesomeIcon icon={faXmark} />
            </button>
          </div>


          {/* ElSearch Barrrrr */}

          <div className="search-bar  relative border-t border-gray-300/50 py-5 " >
            <input type="text" className="form-control w-full " placeholder="Search For Products" />
            <FontAwesomeIcon icon={faMagnifyingGlass} className="absolute right-2 top-1/2 -translate-1/2" />
          </div>


          {/*============ Side Buttons=============== */}
          <div >
            <h2>Main Menu</h2>
            <ul className=" *:hover:bg-gray-200 transition-colors duration-200 *:hover:rounded-lg mt-3  ">
              <li>
                <Link
                  href="/wishlist"
                  className={isActive("/wishlist") ? "text-green-600   bg-green-100  font-semibold    flex  items-center  gap-2 px-2 py-3" : "flex  items-center   gap-2   transition-colors duration-200 px-2 py-3"}>
                  <div className="relative">
                    <FontAwesomeIcon className="text-2xl" icon={faHeart} />
                    <span className="absolute right-0 top-0 -translate-y-1/2 flex justify-center items-center  size-5 rounded-full bg-pink-500 text-white text-sm ">{numOfWishlistItems}</span>
                  </div>
                  <span className="text-sm">Wishlist</span>
                </Link>
              </li>

              <li>
                <Link
                  href="/cart"
                  className={isActive("/cart") ? "text-green-600  bg-green-100 font-semibold  flex  items-center gap-2 px-2 py-3" : "flex  items-center  gap-2  transition-colors duration-200 px-2 py-3"}>
                  <div className="relative">
                    <FontAwesomeIcon icon={faCartShopping} className="text-2xl" />
                    <span className="absolute right-0 top-0 -translate-y-1/2 flex justify-center items-center  size-5 rounded-full bg-green-500 text-white text-sm ">{numOfCartItems}</span>
                  </div>
                  <span className="text-sm">Cart</span>
                </Link>
              </li>

               <li>
                <Link
                  href="/cart"
                  className={isActive("/orders") ? "text-green-600  bg-green-100 font-semibold  flex  items-center gap-2 px-2 py-3" : "flex  items-center  gap-2  transition-colors duration-200 px-2 py-3"}>
                  <div className="relative">
                    <FontAwesomeIcon icon={faBox} className="text-2xl" />
                    <span className="absolute right-0 top-0 -translate-y-1/2 flex justify-center items-center  size-5 rounded-full bg-green-500 text-white text-sm ">{numOfCartItems}</span>
                  </div>
                  <span className="text-sm">Orders</span>
                </Link>
              </li>


              <li>
                <Link
                  href="/account"
                  className={isActive("/account") ? "text-green-600 bg-green-100  font-semibold  flex  items-center gap-2 px-2 py-3" : "flex  items-center gap-2  transition-colors duration-200 px-2 py-3"}>
                  <FontAwesomeIcon className="text-2xl" icon={faUser} />
                  <span className="text-sm">Account</span>
                </Link>
              </li>


            </ul>
          </div>

          <div className="border-t border-gray-300/50 py-5">
            <h2>Account</h2>
            <ul className=" *:hover:bg-gray-200 transition-colors duration-200 *:hover:rounded-lg ">
              {isAuthenticated ? <li className="flex   items-center  gap-2    transition-colors duration-200 cursor-pointer px-2 py-3 " onClick={logout}>
                <FontAwesomeIcon className="text-2xl" icon={faArrowRightFromBracket} />
                <span className="text-sm">Logout</span>
              </li> :
                <>
                  <li>
                    <Link
                      href="/signup"
                      className={isActive("/signup") ? "text-green-600  bg-green-100 font-semibold  flex  items-center  gap-2 px-2 py-3" : "flex  items-center gap-2  transition-colors duration-200 px-2 py-4"}>
                      <FontAwesomeIcon className="text-2xl" icon={faUserPlus} />
                      <span className="text-sm">Sign Up</span>
                    </Link>
                  </li>

                  <li>
                    <Link
                      href="/login"
                      className={isActive("/login") ? "text-green-600 bg-green-100  font-semibold flex items-center gap-2 px-2 py-3 " : "flex  items-center gap-2   transition-colors duration-200 px-2 py-3"}
                    >
                      <FontAwesomeIcon className="text-2xl" icon={faAddressCard} />
                      <span className="text-sm">Login</span>
                    </Link>
                  </li>

                </>
              }


            </ul>

          </div>


        </div>
      </>}

    </header>
  );
}
