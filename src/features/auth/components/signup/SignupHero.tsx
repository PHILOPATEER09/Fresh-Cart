import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLeaf, faShieldHalved, faStar, faTruckFast } from "@fortawesome/free-solid-svg-icons";
import Image from "next/image";
import reviewPhoto from "../../../../assets/images/review-author.png";



export default function SignupHero() {
  return (
    <>
      
<div  className="  hidden lg:block space-y-8 p-6">
  <div className="welcome-message">
      <h2 className="text-4xl font-bold ">Welcome to <span className="text-green-500">FreshCart</span></h2>
      <p className="text-lg  mt-2">Join thousands of happy customers who enjoy fresh groceries delivered right to their doorstep.</p>
  </div>


  <ul className="space-y-5 *:flex *:items-center *:gap-3">
    <li>
      <div className="icon  size-12 rounded-full bg-green-200 flex items-center justify-center text-2xl text-green-800">
        <FontAwesomeIcon icon={faLeaf} />
      </div>
      <div className="content">
        <h3  className="font-bold" >Fresh & Organic</h3>
        <p  className="text-gray-600" >Premium quality products sourced directly from farms</p>
      </div>
    </li>

     <li>
      <div className="icon size-12 rounded-full bg-green-200 flex items-center justify-center text-2xl text-green-800">
       <FontAwesomeIcon icon={faTruckFast} />
      </div>
      <div className="content">
        <h3  className="font-bold" >Fast Delivery</h3>
        <p  className="text-gray-600" >Same-day delivery available in most areas</p>
      </div>
    </li>


     <li>
      <div className="icon size-12 rounded-full bg-green-200 flex items-center justify-center text-2xl text-green-800">
        <FontAwesomeIcon icon={faShieldHalved} />
      </div>
      <div className="content">
        <h3  className="font-bold" >Secure Shopping</h3>
        <p  className="text-gray-600" >Your data and payments are completely secure</p>
      </div>
    </li>
  </ul>


  <div className="review bg-white shadow  p-6 rounded-xl ">
    <div className="flex items-center gap-3">
          <Image src={reviewPhoto} className="size-12 rounded-full" alt="Review Author"></Image>
          <div>
            <h3>Sarah Johnson </h3>
            <div className="rating">
              <FontAwesomeIcon icon={faStar}  className="text-yellow-500"   />
              <FontAwesomeIcon icon={faStar}   className="text-yellow-500"  />
              <FontAwesomeIcon icon={faStar}  className="text-yellow-500"   />
              <FontAwesomeIcon icon={faStar}   className="text-yellow-500"  />
              <FontAwesomeIcon icon={faStar}   className="text-yellow-500"  />
            </div>
          </div>
    </div>

<blockquote className="text-gray-700 italic mt-4" >
  <p>
    "FreshCart has completely changed how I shop for groceries. The quality is amazing and delivery is always on time!"
  </p>
</blockquote>
  </div>

</div>

    </>
  )
}
