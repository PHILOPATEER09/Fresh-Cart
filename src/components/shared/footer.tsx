import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import logo from '../../../public/freshcart-logo.svg'
import minilogo from '../../assets/images/mini-logo.png'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faFacebook, faInstagram, faPinterest, faTwitter } from '@fortawesome/free-brands-svg-icons'
export default function footer() {  
  return (
    <>
      
<footer className='py-5 border-t border-gray-300 mt-10'>
    <div className="container">


         <div className='grid md:grid-cols-2 xl:grid-cols-5 py-5 gap-6 '>
    {/* ========= Frist Section ========= */}
    <div className='xl:col-span-2 space-y-3'>
       <Image src={logo} alt="Fresh Cart Logo"></Image>
       <p>FreshCart is your one-stop destination for fresh groceries, organic produce, and household essentials delivered right to your doorstep</p>
        <ul className='flex items-center gap-4 *:text-gray-500  *:text-2xl'>
            <li><Link href="https://www.facebook.com/?locale=ar_AR" target='_blank' className=' hover:text-blue-600 transition-colors duration-200'  ><FontAwesomeIcon icon={faFacebook} /></Link></li>
            <li><Link href="https://twitter.com/" target='_blank' className=' hover:text-blue-300 transition-colors duration-200'  ><FontAwesomeIcon icon={faTwitter} /></Link></li>
            <li><Link href="https://www.instagram.com/" target='_blank' className=' hover:text-rose-600 transition-colors duration-200'  ><FontAwesomeIcon icon={faInstagram} /></Link></li>
            <li><Link href="https://www.pinterest.com/" target='_blank' className=' hover:text-red-600 transition-colors duration-200'  ><FontAwesomeIcon icon={faPinterest} /></Link></li>
        </ul>

    </div>

     {/* ========= Categories Section ========= */}
     <div>
<h2 className='font-bold text-2xl mb-4'>Categories</h2>
<ul  className='space-y-3 *:hover:text-green-500 *:transition-colors *:duration-200 '>
    <li><Link href={``}>Men's Fashion</Link></li>
    <li><Link href={``}>Women's Fashion</Link></li>
    <li><Link href={``}>Baby & Kids</Link></li>
    <li><Link href={``}>Beauty & Health</Link></li>
    <li><Link href={``}>Electronics</Link></li>
</ul>
     </div>



     {/* ========= Quick Links Section ========= */}
     <div>
<h2 className='font-bold text-2xl mb-4'>Quick Links</h2>
<ul className='space-y-3 *:hover:text-green-500 *:transition-colors *:duration-200 '>
    <li><Link href={`/about`}>About US</Link></li>
    <li><Link href={`/contact`}>Contact Us</Link></li>
    <li><Link href={`/privacy-policy`}>Privacy Policy</Link></li>
    <li><Link href={`/terms`}>Terms of Service</Link></li>
    <li><Link href={`/shipping-policy`}>Shipping Policy</Link></li>
</ul>
     </div>


          {/* ========= Customer Services Section ========= */}
     <div>
<h2 className='font-bold text-2xl mb-4'>Customer Services</h2>
<ul className='space-y-3 *:hover:text-green-500 *:transition-colors *:duration-200 '>
    <li><Link href={`/account`}>My Account</Link></li>
    <li><Link href={`/orders`}>Orders History</Link></li>
    <li><Link href={`/wishlist`}>Wishlist</Link></li>
    <li><Link href={`/returns-and-refunds`}>Returns & Refunds</Link></li>
    <li><Link href={`/help-center`}>Help Center</Link></li>
</ul>
     </div>


 </div>


<div className='flex items-center justify-between py-3 border-t border-gray-300 mt-5 flex-col md:flex-row gap-3'>
<p>© {new Date().getFullYear()} FreshCart. All rights reserved.</p>
 <Image src={minilogo} alt="Fresh Cart Logo" className='w-8'></Image>

</div>


    </div>
</footer>

    </>
  )
}
