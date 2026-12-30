import { zodResolver } from '@hookform/resolvers/zod';

import { useForm } from 'react-hook-form';
import { Link , useNavigate } from 'react-router-dom'
import z from 'zod';
import { FaEyeSlash ,FaEye, FaSpinner  } from "react-icons/fa";
import { useState } from 'react';



import axios from 'axios';


import character from "../../../assets/character.webp";
import axiosInstance from '../../../Axios/AxiosInstancets.ts';
import { toast } from 'react-toastify';


const inputCls = "input w-full bg-base-200 border-transparent";

interface ErrorMsgProps {
  message?: string;
}
function ErrorMsg({ message } : ErrorMsgProps) {
  if (!message) return null;
  return (
    <span role="alert" className="flex items-center gap-1 text-xs font-normal text-error">
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 7v6M12 17h.01" />
      </svg>
      {message}
    </span>
  );
}





export default function Register() {
   const [show,setShow]=useState(false)
   const [isLoding,setIsLoding]=useState(false)
   const navigate=useNavigate()

type FieldCon={
  
  id:string,
  name:keyof RegisterValue,
type?:string,
placeholder:string,
kind?:string

}
  const Fields:FieldCon[]=[{ id:"name" ,name:"name" ,type:"text",placeholder:"Your full name"},
    { id:"username" ,name:"username" ,type:"text",placeholder:"Create a username" },
    { id:"email" ,name:"email" ,type:"email",placeholder:"Enter your email"},
    { id:"dob" ,name:"dateOfBirth" ,type:"date",placeholder:"Enter your dateOfBirth"},
    { id:"gender" ,name:"gender" ,kind:"select",placeholder:"Enter your gender"},
    {id:"password" ,name:"password" ,type:"password",placeholder:"Create a password"},
    {id:"confirm" ,name:"rePassword" ,type:"password",placeholder:"Repeat your password"}
  ]
  
const schema=z.object({
  name:z.string().min(3,"minlength must be 3 charcters").max(15,"maxLength must be 15 charcters").nonempty("name is required").regex(/^[\p{L} ]+$/u, "Use letters and spaces only"),
  username:z.string().min(3,"minlength must be 3 charcters").max(15,"minlength must be 3 charcters").nonempty("name is required").regex(/^[\p{L} ]+$/u, "Use letters and spaces only"),
  email:z.string().email("invalid email"),
  dateOfBirth: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "invalid Date").refine((date) => {
  const UserDate = new Date(date)
  const now = new Date()
  now.setHours(0,0,0,0)
  return UserDate < now
}, "Date must be in the past"),
  gender:z.enum(["male" ,"female"]),
  password:z.string().regex(/(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/,"Use 8+ characters with upper, lower, number and a symbol"),
  rePassword:z.string()


}).refine((object) => object.password === object.rePassword ,{
  path:["rePassword" ]
  , error:"Passwords don’t match"
}  )
  type RegisterValue=z.infer<typeof schema>
const form=useForm<RegisterValue>({
  defaultValues:{
  
  name: "",
  username: "",
  email: "",
  dateOfBirth: "",

  password: "",
  rePassword: ""

  },
  resolver:zodResolver(schema) ,
  mode:"all"
}

)
const HandleRegister=async(values:RegisterValue) =>{
  console.log(values)
  try {
    setIsLoding(true)

const {data}=await axiosInstance.post("/users/signup",values)

toast.success(data.message, {
position: "top-right",
autoClose: 1000,
hideProgressBar: false,
closeOnClick: true,
pauseOnHover: true,
draggable: true,
progress: undefined,
theme: "light",

});

navigate("/")
    
  } catch (error) {
     if (axios.isAxiosError(error)) {
   
    toast.error(error?.response?.data?.message, {
position: "top-right",
autoClose: 1000,
hideProgressBar: false,
closeOnClick: true,
pauseOnHover: true,
draggable: true,
progress: undefined,
theme: "light",

});
  }
  }finally {
    setIsLoding(false)

}

}
const {register,handleSubmit ,formState ,watch}=form

const pass=watch("password")


  return (
  <> 

  <title>Create Account | Circle Post</title>
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top_left,_#eeedff_0%,_#f8f8fc_45%,_#ffffff_100%)] px-4 py-8 text-slate-900 sm:px-8 lg:py-12">
      <main className="mx-auto grid min-h-[calc(100vh-6rem)] max-w-6xl items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <section className="relative flex min-h-[250px] items-center justify-between overflow-hidden rounded-[2rem] bg-[#eeedff] px-7 py-8 sm:px-10 lg:min-h-[620px] lg:flex-col lg:items-start lg:justify-between lg:px-12 lg:py-12">
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/60 blur-3xl" />
          <div className="relative z-10 max-w-md">
            <div className="mb-10 inline-flex items-center gap-2 rounded-full bg-white/80 px-3.5 py-2 text-sm font-bold tracking-wide text-primary shadow-sm">
              <span className="h-2 w-2 rounded-full bg-primary" />
              Circl
            </div>
            <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              Your people,
              <br />
              your circle.
            </h1>
            <p className="mt-4 max-w-sm text-base leading-relaxed text-slate-600 sm:text-lg">
              A place to connect, share, and stay close to the people who matter.
            </p>
            <p className="mt-7 text-sm text-slate-600">
              Already have an account?{" "}
              <Link to={"/"} className="font-semibold text-primary underline-offset-4 hover:underline">
                Log in here
              </Link>
            </p>
          </div>
          <img
            src={character}
            alt="Illustration of a person checking their phone with a smiley chat bubble"
            className="relative z-10 hidden h-[min(48vh,380px)] w-auto self-center object-contain lg:block"
          />
        </section>

        <section className="mx-auto w-full max-w-[560px] rounded-[1.75rem] border border-slate-200/80 bg-white p-6 shadow-[0_24px_70px_-35px_rgba(47,39,130,0.35)] sm:p-9">
          <div className="mb-7">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Create your account</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-500">
              Join Circl and start connecting with your people.
            </p>
          </div>
          <form onSubmit={handleSubmit(HandleRegister)} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {Fields.map((Field) =>
              Field.kind === "select" ? (
                <label key={Field.id} className="grid content-start gap-2 text-sm font-semibold text-slate-700">
                  Gender
                  <select
                    {...register("gender")}
                    id="gender"
                    defaultValue=""
                    className="w-full rounded-xl border bg-slate-50 py-3 pl-11 pr-4 text-sm text-slate-800 outline-none transition focus:bg-white border-slate-200 focus:border-[#00298d]"
                  >
                    <option value="">Select</option>
                    <option>female</option>
                    <option>male</option>
                  
                  </select>
                  <ErrorMsg message={formState.errors.gender?.message} />
                </label>
              ) : (
                <label
                  key={Field.id}
                  className={`grid relative content-start gap-2 text-sm font-semibold text-slate-700 ${
                    Field.name === "email" ? "sm:col-span-2" : ""
                  }`}
                >
                  {Field.name === "dateOfBirth"
                    ? "Date of birth"
                    : Field.name === "rePassword"
                      ? "Confirm password"
                      : Field.name.charAt(0).toUpperCase() + Field.name.slice(1)}
                  <input
                    {...register(Field.name)}
                    type={Field.name === "password" &&  show  ? "text" : Field.type  }
                    id={Field.id}
                    placeholder={Field.placeholder}
                    className={`${inputCls} h-12 rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm font-normal text-slate-800 placeholder:text-slate-400 focus:border-primary focus:bg-white focus:outline-none focus:ring-4 focus:ring-primary/10`}
                  />
                  <ErrorMsg message={formState.errors[Field.name]?.message} />



                  {Field.name ==="password" && pass && <span className=' absolute top-11 inset-e-3' onClick={()=> setShow(!show)}  >    {show ? <FaEye /> : <FaEyeSlash /> }  </span>}
                </label>
              )
            )}

          <button
  disabled={isLoding}
  type="submit"
  className="btn btn-primary mt-2 h-12 w-full rounded-xl text-sm font-semibold shadow-lg shadow-primary/20 sm:col-span-2
             disabled:bg-primary disabled:text-primary-content disabled:opacity-70
             disabled:cursor-not-allowed disabled:pointer-events-auto disabled:shadow-lg"
>
  {isLoding ? <FaSpinner className="animate-spin" /> : "Create account"}
</button>
          </form>
        </section>
      </main>
    </div>
  </>
  );}

