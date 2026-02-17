"use client";

import { useState, useRef, ChangeEvent, KeyboardEvent, ClipboardEvent } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { verifyCodeSchema, VerifyCodeValues } from "@/features/auth/schemas/forgetpassword.schema";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheckCircle, faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";

import { VerifyCode } from "@/features/auth/server/forgetpass.actions";

export default function VerifyCodeForm() {
    const router = useRouter();
    const [otp, setOtp] = useState<string[]>(new Array(6).fill(""));
    const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

    const {
        handleSubmit,
        setValue,
        formState: { errors, isSubmitting },
    } = useForm<VerifyCodeValues>({
        resolver: zodResolver(verifyCodeSchema),
    });

    const handleChange = (e: ChangeEvent<HTMLInputElement>, index: number) => {
        const { value } = e.target;
        if (isNaN(Number(value))) return;

        const newOtp = [...otp];
        newOtp[index] = value.substring(value.length - 1);
        setOtp(newOtp);

        const combinedCode = newOtp.join("");
        setValue("code", combinedCode, { shouldValidate: combinedCode.length === 6 });

        if (value && index < 5 && inputRefs.current[index + 1]) {
            inputRefs.current[index + 1]?.focus();
        }
    };

    const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>, index: number) => {
        if (e.key === "Backspace" && !otp[index] && index > 0 && inputRefs.current[index - 1]) {
            inputRefs.current[index - 1]?.focus();
        }
    };

    const handlePaste = (e: ClipboardEvent<HTMLDivElement>) => {
        e.preventDefault();
        const pastedData = e.clipboardData.getData("text").slice(0, 6);
        if (!/^\d+$/.test(pastedData)) return;

        const newOtp = pastedData.split("").concat(new Array(6).fill("")).slice(0, 6);
        setOtp(newOtp);

        const combinedCode = newOtp.join("");
        setValue("code", combinedCode, { shouldValidate: true });

        const nextIndex = Math.min(pastedData.length, 5);
        inputRefs.current[nextIndex]?.focus();
    };

    const onSubmit = async (values: VerifyCodeValues) => {
        try {
            console.log("Submitting code:", values.code);

      
            const response = await VerifyCode(values.code);

            
            if (response.status === "Success" || response.statusMsg === "success") {
                 toast.success("Code verified successfully!");
                 router.push("/reset-password"); 
            } else {
                 toast.error("Invalid code");
            }

        } catch (error: any) {
            console.error("Verification error:", error);
            
            toast.error(error.message);
        }
    };

    return (
        <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 lg:p-24 bg-white">
            <div className="w-full max-w-md space-y-8">
                <div className="text-center lg:text-left">
                    <h1 className="text-3xl font-bold text-gray-900">
                        Enter Verification Code
                    </h1>
                    <p className="mt-2 text-gray-600">
                        We've sent a 6-digit code to your email. Please enter it below.
                    </p>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 mt-10">
                    <div>
                        <div className="flex gap-3 sm:gap-4 justify-center lg:justify-start"onPaste={handlePaste}>
                  {otp.map((digit, index) => (
                    <input
                     key={index}
                     type="text"
                     inputMode="numeric"
                     maxLength={1}
                     value={digit}
                     ref={(el) => { inputRefs.current[index] = el; }}
                     onChange={(e) => handleChange(e, index)}
                      onKeyDown={(e) => handleKeyDown(e, index)}
                        className={`w-12 h-14 sm:w-14 sm:h-16 text-center text-2xl font-bold border-2 rounded-xl focus:outline-none transition-all shadow-sm ${errors.code && otp.join("").length === 6
                          ? "border-red-300 focus:border-red-500 focus:ring-4 focus:ring-red-100 bg-red-50 text-red-900"
                          : "border-gray-200 focus:border-green-500 focus:ring-4 focus:ring-green-100 text-gray-900" }`} />))}
                        </div>
                        {errors.code && (
                    <p className="text-sm text-red-600 mt-3 text-center lg:text-left font-medium">
                        {errors.code.message}
                      </p>
                        )}
                    </div>

                    <button
                        type="submit"
                        disabled={isSubmitting || otp.some((d) => d === "")}
                        className="w-full bg-linear-to-r from-green-600 to-green-700 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-all disabled:opacity-70 disabled:cursor-not-allowed shadow-md hover:shadow-lg"
                    >
                        {isSubmitting ? (
                            "Verifying..."
                        ) : (
                            <>
                                <FontAwesomeIcon icon={faCheckCircle} />
                                Verify Code
                            </>
                        )}
                    </button>
                </form>

                <div className="text-center mt-6">
                    <p className="text-sm text-gray-600 mb-4">
                        Didn't receive the code?{" "}
                        <button type="button" className="text-green-600 hover:text-green-700 font-semibold hover:underline">
                            Resend
                        </button>
                    </p>
                    <Link
                        href="/login"
                        className="text-sm font-medium text-gray-500 hover:text-green-600 flex items-center justify-center gap-2 transition-colors"
                    >
                        <FontAwesomeIcon icon={faArrowLeft} className="text-xs" />
                        Back to Login
                    </Link>
                </div>
            </div>
        </div>
    );
}