import Image from "next/image" ;
import loginHero from "../../../../assets/images/login.png"
import { faClock, faQuestion, faShieldHalved, faTruckFast } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function LoginHero() {
  return (
    <>

<div className="  hidden lg:block  pt-15   gap-4">
      <div className="shadow-2xl rounded-3xl  ">
        <Image  className="w-full h-96 object-cover " src={loginHero} alt="Login Hero" width={500} height={500} />
      </div>

      <div className="text-center p-6">
<h2 className="text-4xl font-bold">Fresh Groceries Deliverd</h2>
<p>join thousands of happy customers who trust FreshCart for their daily needs   </p>

<div className="allIcons flex flex-col lg:flex-row j justify-center items-center gap-4   pt-5 space-x-5  *:flex *:items-center *:justify-center ">
    <div>
    <FontAwesomeIcon icon={faTruckFast}     className='text-green-600'/>
    <p  className="text-gray-500 " >Free Delivery</p>
    </div>        
   <div>
   <FontAwesomeIcon icon={faShieldHalved}    className='text-green-600'/>
    <p  className="text-gray-500 " >Secure Payment</p>
    </div> 
    
    <div>
   <FontAwesomeIcon icon={faClock}   className='text-green-600' />
    <p  className="text-gray-500 " >24/7 Support</p>
    </div> 
    
           
</div>
      </div>
      </div>
    </>
  )
}
