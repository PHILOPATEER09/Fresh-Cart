"use server";

import axios from "axios";


export async function ForgotPassword(email: string) {
  try {
    console.log("Server received email:", email);

    const { data } = await axios.post(
      `https://ecommerce.routemisr.com/api/v1/auth/forgotPasswords`,
      { email: email }
    );
    return data;

  } catch (error: any) {
  console.log("=== ERROR DETAILS ===");
  console.log(error.response?.data);   
  console.log(error.response?.status); 
  console.log("======================");

  const errorMessage = error.response?.data?.message || "Failed to send code";
  return { error: errorMessage };
}

}


export async function VerifyCode(code: string) {
  try {
    console.log("Server received code:", code);

    const { data } = await axios.post(
      `https://ecommerce.routemisr.com/api/v1/auth/verifyResetCode`,
      { resetCode: code }
    );
    return data;

  } catch (error: any) {
    console.error("Verify Code API Error:", error.response?.data);
    const errorMessage = error.response?.data?.message || "Invalid Code";
    return { error: errorMessage };
  }
}