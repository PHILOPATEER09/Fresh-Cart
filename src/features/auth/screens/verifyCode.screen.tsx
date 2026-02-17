import ForgetPasswordHero from "@/features/auth/components/forgetpassword/forgetPasswordHero";
import VerifyCodeForm from "@/features/auth/components/forgetpassword/verifyCode";

export const metadata = {
    title: "Verify Code - FreshCart",
    description: "Enter the verification code sent to your email.",
};

export default function VerifyCodeScreen() {
    return (
        <div className="min-h-screen flex flex-col lg:flex-row bg-white">
            
            <ForgetPasswordHero />

            
            <VerifyCodeForm />
        </div>
    );
}
