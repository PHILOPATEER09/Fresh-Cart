import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheckCircle, faShieldAlt, faLock } from "@fortawesome/free-solid-svg-icons";
import Image from "next/image";
import security from "@/assets/images/securityy.png"
export default function VerifyCodeHero() {
  return (
    <div className="hidden lg:flex lg:w-1/2 bg-green-50 flex-col items-center justify-center p-12 relative overflow-hidden">

      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-10 left-10 w-32 h-32 rounded-full bg-green-300 blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-40 h-40 rounded-full bg-green-300 blur-3xl"></div>
      </div>

      <div className="text-center relative z-10 max-w-lg">

        <div className="relative w-full h-80 mb-8 flex items-center justify-center rounded-2xl">
          <Image
            src={security}
            alt="Security Illustration"
            className="w-80 h-80 object-contain drop-shadow-xl rounded-full bg-white"
          />
        </div>

        <h2 className="text-3xl font-extrabold text-gray-900 mb-4">
          Verify Your Identity
        </h2>
        <p className="text-gray-600 mb-12">
          We've sent a code to your email. Enter it to secure your account and reset your password.
        </p>

       
        <div className="flex items-center justify-center gap-6 text-sm font-medium text-gray-500">
          <div className="flex items-center gap-2">
            <FontAwesomeIcon icon={faCheckCircle} className="text-green-600" />
            Email Sent
          </div>
          <div className="flex items-center gap-2">
            <FontAwesomeIcon icon={faShieldAlt} className="text-green-600" />
            Secure Input
          </div>
          <div className="flex items-center gap-2">
            <FontAwesomeIcon icon={faLock} className="text-green-600" />
            Encrypted
          </div>
        </div>
      </div>
    </div>
  );
}