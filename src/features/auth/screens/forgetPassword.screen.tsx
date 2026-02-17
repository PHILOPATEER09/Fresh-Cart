import VerifyCodeHero from "@/features/auth/components/forgetpassword/forgetPasswordHero";
import ForgetPasswordForm from "@/features/auth/components/forgetpassword/forgetPasswordForm";

export const metadata = {
  title: "Verify Your Account",
  description: "Enter the verification code sent to your email.",
};

export default function VerifyCodePage() {
  return (

    <div className="min-h-screen flex flex-col lg:flex-row bg-white">


      <VerifyCodeHero />


      <ForgetPasswordForm />

    </div>
  );
}