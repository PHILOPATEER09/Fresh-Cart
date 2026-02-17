"use client";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFacebook, faGoogle } from "@fortawesome/free-brands-svg-icons";
import { faSpinner, faUserPlus } from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";
import { SubmitHandler, useForm } from "react-hook-form";
import { LoginFormValues, loginSchema } from "../../schemas/login.schema";

import { zodResolver } from "@hookform/resolvers/zod";
import loginAction from "../../server/login.actions";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { setToken } from "../../server/auth.action";
import { setAuthInfo } from "../../store/auth.slice";
import { useDispatch } from "react-redux";


export default function SignupForm() {
  const router = useRouter()
  const dispatch =useDispatch()

  const { register, handleSubmit, setError, formState: { errors, isSubmitting } } = useForm<LoginFormValues>({
    defaultValues: {
      email: '',
      password: '',
      rememberMe: false,
    },


    resolver: zodResolver(loginSchema),
    mode: "onSubmit",
    reValidateMode: "onChange"
  })

  const onSubmit: SubmitHandler<LoginFormValues> = async (values) => {
    try {
      const response = await loginAction(values);
      if (response.success) {
      await setToken(response.data.token, values.rememberMe??false)
      dispatch(setAuthInfo({isAuthenticated:true, userInfo: response.data.user}))


        toast.success(response?.message);
        setTimeout(() => {
          router.push('/')
        }, 3000)
      } else {
        if (response?.errors) {
          Object.keys(response.errors).forEach((key) => {
            setError(key as keyof LoginFormValues, { message: response.errors[key] })
          })
        }
      }
    } catch (error) {

    }
  }





  return (
    <>
      <div className="shadow-lg rounded-xl p-6 space-y-9 bg-white ">
        {/* ====Head Content===== */}
        <div className="text-center px-6 space-y-4 py-10 ">
          <h2 className="text-4xl font-bold "><span className="text-green-500">Fresh</span> Cart</h2>
          <h3 className="text-3xl font-semibold">Welcome Back!</h3>
          <p className="mt-1">Sign in to continue your fresh shopping experience</p>
        </div>


        {/* ====Buttons===== */}


        <div className="flex  gap-2 *:flex *:items-center *:justify-center *:w-full *:gap-3 *:hover:bg-gray-400  *:transition-colors *:duration-200 *:shadow-md">
          <button className="btn  bg-transparent border-2 border-gray-200/20">
            <FontAwesomeIcon icon={faGoogle} className="text-red-500" />
            <span>Google</span>
          </button>


          <button className="btn  bg-transparent border-2 border-gray-200/20">
            <FontAwesomeIcon icon={faFacebook} className="text-blue-500" />
            <span>Facebook</span>
          </button>

        </div>


        {/* ====OR===== */}

        <div className=" relative w-full h-0.5 bg-gray-300/50">
          <span className="absolute left-1/2 top-1/2 -translate-1/2 px-4 bg-white">OR CONTINUE WITH EMAIL</span>
        </div>






        {/* =====Form====== */}

        <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
          {/* === email ==== */}
          <div className="email flex flex-col ">
            <label htmlFor="email">Email</label>
            <input className="form-control" type="email" id="email" placeholder="Enter your email "
              {...register('email')}
            />
            {errors.email && <p className="text-red-500">{errors.email.message}</p>}

          </div>



          {/* === Password ==== */}
          <div className="password flex flex-col ">
            <div className="flex justify-between">
              <label htmlFor="password">Password</label>
            <Link href="/forget-password" className="text-green-500 underline">Forget Password</Link>
            </div>
            <input className="form-control" type="password" id="password" placeholder="Enter your password"
              {...register('password')}
            />
            {errors.password && <p className="text-red-500">{errors.password.message}</p>}

          </div>





          {/* =======Terms======== */}

          <div className="sign-term flex  gap-3  *:space-x-2  ">
            <div>
              <input type="checkbox" className="accent-green-500 size-3" id="sign-term"
                {...register('rememberMe')}
              />

              <label htmlFor="sign-term">Keep me signed in.</label>

            </div>

          </div>


          {/* ======Submit Button======== */}
          <button type="submit" className="btn w-full flex items-center gap-2 justify-center rounded-xl bg-green-600 text-white  hover:bg-green-700 hover:shadow-xl transition-colors duration-200 cursor-pointer disabled:cursor-not-allowed" disabled={isSubmitting}>
            {
              isSubmitting ? <><FontAwesomeIcon icon={faSpinner} spin className="text-white me-2" /><span>Signing in</span></> : <span>Sign in</span>

            }
          </button>


        </form>


        {/* ===== Have an Account?======= */}
        <p className="p-4 pt-8 border-t border-gray-300 text-center">New at freshcart? <Link href="/signup" className="text-green-500 underline">Create an account</Link></p>
      </div>
    </>
  )
}
