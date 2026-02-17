import SignupBenefits from "../components/signup/SignupBenefits";
import SignupForm from "../components/signup/SignupForm";
import SignupHero from "../components/signup/SignupHero";
import { useForm } from "react-hook-form";

export default function SignupScreen() {



  return (
    <>
<main className="py-5">
  <div className="container grid lg:grid-cols-2 lg:gap-12  py-12 ">

    
  <div className="">
    <SignupHero />
  </div>



  <div>
    <SignupForm />
  </div>
</div>
<div>
    <SignupBenefits />
</div>

</main>
    </>
  )
}
