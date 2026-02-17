"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { forgetPasswordSchema, ForgetPasswordValues } from "@/features/auth/schemas/forgetpassword.schema";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope, faArrowLeft, faKey, faLock } from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { ForgotPassword } from "@/features/auth/server/forgetpass.actions";

export default function ForgetPasswordForm() {
  const router = useRouter();

  const { register, handleSubmit, formState: { errors, isSubmitting }, } = useForm<ForgetPasswordValues>({
    resolver: zodResolver(forgetPasswordSchema),
  });

  const onSubmit = async (values: ForgetPasswordValues) => {
    try {
      console.log("Sending code to:", values.email);


      const response = await ForgotPassword(values.email);

      console.log("API Response:", response);

      if (response?.error) {
        toast.error(response.error);
        return;
      }


      toast.success("Reset code sent successfully!");
      router.push(`/forget-password/verifyCode`);
    } catch (error: any) {
      console.error("Forgot password error:", error);
      toast.error(error?.response?.data?.message || "Failed to send code. Please try again.");
    }
  };

  return (
    <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 lg:p-24 bg-white">
      <div className="w-full max-w-md">


        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold text-gray-900">
            <span className="text-green-600">Fresh</span>Cart
          </h1>
        </div>


        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-gray-900">Forgot Password?</h2>
          <p className="text-gray-500 mt-1">No worries, we'll send you a reset code</p>
        </div>


        <div className="flex items-center justify-center gap-4 mb-10">

          <div className="relative">
            <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600 ring-4 ring-green-50 shadow-sm">
              <FontAwesomeIcon icon={faEnvelope} />
            </div>
          </div>
          <div className="w-12 h-0.5 bg-gray-200"></div>


          <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-400">
            <FontAwesomeIcon icon={faKey} className="text-xs" />
          </div>
          <div className="w-12 h-0.5 bg-gray-200"></div>


          <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-400">
            <FontAwesomeIcon icon={faLock} className="text-xs" />
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div>
            <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
              Email Address
            </label>
            <div className="relative">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                <FontAwesomeIcon icon={faEnvelope} />
              </div>
              <input
                type="email"
                id="email"
                placeholder="Enter your email address"
                className={`w-full px-4 py-3 pl-11 border rounded-lg focus:outline-none transition-all ${errors.email
                  ? "border-red-300 focus:border-red-500 focus:ring-4 focus:ring-red-50"
                  : "border-gray-300 focus:border-green-500 focus:ring-4 focus:ring-green-50"
                  }`}
                {...register("email")}/>
            </div>
            {errors.email && (
              <p className="text-sm text-red-600 mt-2">
                {errors.email.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-green-600 hover:bg-green-700 text-white py-3.5 rounded-lg font-bold shadow-md hover:shadow-lg transition-all disabled:opacity-70 disabled:cursor-not-allowed">
            {isSubmitting ? "Sending Code..." : "Send Reset Code"}
          </button>
        </form>

        <div className="text-center mt-8 space-y-6">
          <Link href="/login" className="inline-flex items-center gap-2 text-sm font-medium text-green-600 hover:text-green-700 transition-colors">
            <FontAwesomeIcon icon={faArrowLeft} className="text-xs" />
            Back to Sign In
          </Link>

          <div className="pt-6 border-t border-gray-100">
            <p className="text-sm text-gray-600">
              Remember your password?{" "}
              <Link href="/login" className="text-green-600 font-bold hover:underline">
                Sign In
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}