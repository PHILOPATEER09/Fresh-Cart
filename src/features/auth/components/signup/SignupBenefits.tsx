import { faClockRotateLeft, faTag, faTruckFast } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";


export default function SignupBenefits() {
  return (
    <>

    <div className="  hidden lg:block border-t  border-gray-300/50 p-8 bg-gray-200/40">
      <h2 className="text-2xl font-bold text-center mb-6">Why Join FreshCart?</h2>
    <ul className=" grid lg:grid-cols-3 gap-3 text-center container px-12 mb-12 *:max-w-56  ">
       


    <li className="text-center space-y-4  flex flex-col items-center">
      <div className="icon   size-12 rounded-full bg-green-200 flex items-center justify-center r text-2xl text-green-800">
         <FontAwesomeIcon icon={faTruckFast}   />
      </div>
      <div className="content space-y-3">
       <h3 className="text-lg font-semibold">Faster Checkout</h3>
          <p>Save your information for faster checkout in the future.</p>
      </div>
    </li>



    <li className="text-center space-y-4  flex flex-col items-center">
      <div className="icon  size-12 rounded-full bg-green-200 flex items-center justify-center text-2xl text-green-800">
        <FontAwesomeIcon icon={faTag}   />
      </div>
      <div className="content space-y-3">
       <h3 className="text-lg font-semibold">Exclusive Offers</h3>
          <p>Get access to member-only discounts and early sale notifications.</p>
      </div>
    </li>


       <li className="text-center space-y-4  flex flex-col items-center">
      <div className="icon  size-12 rounded-full bg-green-200 flex items-center justify-center text-2xl text-green-800">
         <FontAwesomeIcon icon={faClockRotateLeft}   />
      </div>
      <div className="content space-y-3">
       <h3 className="text-lg font-semibold">Order History</h3>
          <p>Easily track and reorder your favorite products from past purchases.</p>
      </div>
    </li>

        

      
       </ul>
        </div>
    </>
  )
}
