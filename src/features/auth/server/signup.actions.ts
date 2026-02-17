'use server'

import { log } from "console";
import { SignupFormValues, signupschema } from "../schemas/signup.schema";
import { email, success } from "zod";
import axios , {AxiosError, AxiosRequestConfig} from "axios" ;

export default async function signupAction(values :SignupFormValues){

    const validationResult = signupschema.safeParse(values)
    if(!validationResult.success){
const errors:Record<string , string> ={} ;

if(validationResult.error){

validationResult.error.issues.forEach( (issue) => {
const field = issue.path[0] as string;
const message = issue.message;

if(!errors[field]){
errors[field] = message ;

}

}) ;

}

return{

    success: false ,
    message : "Validation errors",
    errors
}

    }

const {term1, term2, ...reqeustBody}= values

try{

const options = {

    url : "https://ecommerce.routemisr.com/api/v1/auth/signup" ,
    method :"POST",
    data:reqeustBody,
    
}

const {data} = await axios.request(options) 


if(data.message === 'success'){
    return{
success : true ,
message : "Account Created successfully",
data 

}
}

return{

success : false ,
message : data.message || "Signup Failed"

}

}catch (error){

if(error instanceof AxiosError){
     const errorMessage = error.response?.data.message ;
     if(errorMessage === 'Account Already Exists'){
        return{
            success: false ,
            message : 'Account Exists',
           errors :{
            email : 'an account with this email already exists '

           } 
        }


     }

}
return{
success : false ,
message : 'Something went wrong ... try again later  '

}

}

}