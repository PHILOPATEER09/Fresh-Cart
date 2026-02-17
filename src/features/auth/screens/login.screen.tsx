import LoginForm from "../components/Login/LoginForm";
import LoginHero from "../components/Login/LoginHero";

export default function LoginScreen() {
  return (
    <>
      
     <main className="py-5">
       <div className="container grid lg:grid-cols-2 lg:gap-12  py-12 ">
     
         
         
       <div className="">
         <LoginHero />
       </div>
     
    
     
       <div>
         <LoginForm />
       </div>
     </div>
     
     
     </main>
    </>
  )
}

