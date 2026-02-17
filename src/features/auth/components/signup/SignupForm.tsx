"use client";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFacebook, faGoogle } from "@fortawesome/free-brands-svg-icons";
import { faSpinner, faUserPlus } from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";
import { SubmitHandler } from "react-hook-form";
import { useForm } from "react-hook-form";
import { SignupFormValues } from "../../schemas/signup.schema";
import { zodResolver } from "@hookform/resolvers/zod";

import { signupschema } from "../../schemas/signup.schema";
import signupAction from "../../server/signup.actions";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";

export default function SignupForm() {

const router = useRouter();


const {register ,handleSubmit , setError , formState:{errors , isSubmitting} }=useForm <SignupFormValues>({
defaultValues:{ 
name:"",

email:"",
password:"",
rePassword:"" , 
term1:false,
term2:false 
},

resolver: zodResolver(signupschema) ,

mode :'onSubmit' ,
reValidateMode: "onChange"  ,




}) ;




const onSubmit : SubmitHandler<SignupFormValues> = async (values) => {
   try{
    const response = await   signupAction(values)
    if(response?.success){
      toast.success(response.message) ;
setTimeout(() => {
  router.push("/login")
} , 2000)
    }else{
      if(response?.errors){
      Object.keys(response.errors).forEach((key) => {

        setError(key as keyof SignupFormValues ,{
          message : response.errors[key] , 
        })
      })

        } 

    }

   }catch{


   }

};



  return (
    <>
    <div className="shadow-lg rounded-xl p-6 space-y-6 bg-white ">
      {/* ====Head Content===== */}
      <div className="text-center px-6 py-10 ">
        <h2 className="text-4xl font-bold ">Create Your Account</h2>
        <p className="mt-1">Start your fresh journey with us today</p>
      </div>


          {/* ====Buttons===== */}


      <div className="flex  gap-2 *:flex *:items-center *:justify-center *:w-full *:gap-3 *:hover:bg-gray-400  *:transition-colors *:duration-200 *:shadow-md">
        <button className="btn  bg-transparent border-2 border-gray-200/20">
        <FontAwesomeIcon icon={faGoogle}  className="text-red-500"/>
        <span>Google</span>
        </button>
        

         <button className="btn  bg-transparent border-2 border-gray-200/20">
        <FontAwesomeIcon icon={faFacebook}  className="text-blue-500"/>
        <span>Facebook</span> 
        </button>

      </div>


          {/* ====OR===== */}

      <div className=" relative w-full h-0.5 bg-gray-300/50">
        <span className="absolute left-1/2 top-1/2 -translate-1/2 px-4 bg-white">or</span>
      </div>






          {/* =====Form====== */}



     <form className="space-y-5 " onSubmit={handleSubmit (onSubmit)}>

    <div className="">



                   {/* === Name ==== */}

      <div className="name  flex flex-col ">
        <label htmlFor="name">Frist Name</label>
        <input   className="form-control" type="text" id="name"  placeholder="Philo"
        {...register("name")}
        />
        {errors.name && <p className="text-red-500 mt-0.5">*{errors.name.message} </p>}
      </div>


                          {/* === Last name ==== */}

   

    </div>



                    {/* === email ==== */}
      <div className="email flex flex-col ">
        <label htmlFor="email">Email</label>
        <input   className="form-control"type="email" id="email"  placeholder="philo.samaan@example.com"
        {...register("email")}
        />
        {errors.email && <p className="text-red-500 mt-0.5">*{errors.email.message} </p>}
      </div>



                    {/* === phone ==== */}
      <div className="phone flex flex-col ">
        <label htmlFor="phone">Phone</label>
        <input  className="form-control" type="tel" id="phone"  placeholder="+2 012 2012 5409"
        {...register("phone")}
        />
        {errors.phone && <p className="text-red-500 mt-0.5">*{errors.phone.message} </p>}
      </div>



                    {/* === Password ==== */}
      <div className="password flex flex-col ">
        <label htmlFor="password">Password</label>
        <input  className="form-control" type="password" id="password"  placeholder="create a strong password"
        {...register("password")}
        />
      
           <div className="password-strenght flex items-center gap-2  mt-2 mb-1 ">
        <div className="bar overflow-hidden w-full bg-gray-200 h-1 rounded-full mt-2 mb-1 ">
            <div className="progressbar w-1/4 h-2 rounded-full bg-red-500 ">

             </div>
        </div>
        <span>Weak</span>
      </div>

{errors.password ? ( <p className="text-red-500 mt-0.5">*{errors.password.message } </p> )  :( 
      <p className="text-sm -mt-1">Must be at least 8 characters with numbers and symbols</p>) }
      </div>

   
                          {/* === RE Password ==== */}
      <div className="re-password flex flex-col ">
        <label htmlFor="re-password">Confirm Password</label>
        <input  className="form-control" type="password" id="re-password"  placeholder="confirm your password"
        {...register("rePassword")}
        />
        {errors.rePassword && <p className="text-red-500 mt-0.5">*{errors.rePassword.message} </p>}
      </div>



                    {/* =======Terms======== */}

<div className="terms flex flex-col gap-3  *:space-x-2  ">
  <div>
    <input type="checkbox" className="accent-green-500 size-3"  id="term1" 
    {...register("term1")}
    />
    
    <label htmlFor="term1">I'd like to receive promotional emails about new products, discounts, and exclusive offers.</label>
    {errors.term1 && <p className="text-red-500 mt-0.5">*{errors.term1.message} </p>}
  </div>
  <div>
    <input type="checkbox" className="accent-green-500 size-3"  id="term2" 
    {...register("term2")}
    />
    <label htmlFor="term2">I agree to the 
      <Link href={`/terms`} className="text-green-500 underline">Terms of Service</Link> and 
      <Link href={`/privacy-policy`} className="text-green-500 underline">Privacy Policy</Link>.
    </label>
    {errors.term2 && <p className="text-red-500 mt-0.5">*{errors.term2.message} </p>}
  </div>
</div>


                  {/* ======Submit Button======== */}
<button type="submit" disabled={isSubmitting} className="btn w-full flex items-center gap-2 justify-center rounded-xl bg-green-600 text-white  hover:bg-green-700 hover:shadow-xl transition-colors duration-200 cursor-pointer disabled:cursor-not-allowed">
{isSubmitting ? <>
<FontAwesomeIcon icon={faSpinner} />
<span>Creating an account </span>
</> : <>

<FontAwesomeIcon icon={faUserPlus} />
<span>Create my Account</span></>}
</button>


     </form>


                      {/* ===== Have an Account?======= */}
<p className="p-4 pt-8 border-t border-gray-300 text-center">Already have an account? <Link href="/login" className="text-green-500 underline">Login</Link></p>
</div>
    </>
  )
}
