import { zodResolver } from "@hookform/resolvers/zod";
import { useContext, useState } from "react";
import { useForm } from "react-hook-form";
import { FaEye, FaEyeSlash, FaSpinner } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import z from "zod";
import { toast } from "react-toastify";
import axios from "axios";
import character from "../../../assets/character.webp";
import axiosInstance from "../../../Axios/AxiosInstancets.ts";
import { UserContext } from "../../../context/UserContext";


type ErrorMessage = {
  message?: string;
};

function ErrorMsg({ message }: ErrorMessage) {
  if (!message) return null;

  return (
    <span role="alert" className="flex items-center gap-1 text-xs font-normal text-error">
      <svg
        width="12"
        height="12"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="10" />
        <path d="M12 7v6M12 17h.01" />
      </svg>
      {message}
    </span>
  );
}

const schema = z.object({
  email: z.string().email("invalid email"),
  password: z.string().min(1, "password is required"),
});

type LoginValue = z.infer<typeof schema>;

type FieldCon = {
  id: string;
  name: keyof LoginValue;
  label: string;
  type: string;
  placeholder: string;
};

const Fields: FieldCon[] = [
  { id: "email", name: "email", label: "Email", type: "email", placeholder: "Enter your email" },
  { id: "password", name: "password", label: "Password", type: "password", placeholder: "Enter your password" },
];

const toastOptions = {
  position: "top-right" as const,
  autoClose: 1000,
  hideProgressBar: false,
  closeOnClick: true,
  pauseOnHover: true,
  draggable: true,
  theme: "light" as const,
};

export default function Login() {
  const [show, setShow] = useState(false);
  const [isLoding, setIsLoding] = useState(false);
  const navigate = useNavigate();
  const{setUserToken}=useContext(UserContext)

  const form = useForm<LoginValue>({
    defaultValues: {
      email: "",
      password: "",
    },
    resolver: zodResolver(schema),
    mode: "all",
  });

  const { register, handleSubmit, formState: { errors }, watch } = form;
  const pass = watch("password");

  const HandleLogin = async (values: LoginValue) => {
    try {
      setIsLoding(true);
      const { data } = await axiosInstance.post("/users/signin", values);
      
        setUserToken(data.data.token)
        localStorage.setItem("userToken",data.data.token)
      toast.success(data.message, toastOptions);
      
      navigate("/home");


    } catch (error) {
      if (axios.isAxiosError<{ message?: string }>(error)) {
        toast.error(error.response?.data?.message ?? "Something went wrong", toastOptions);
      }
    } finally {
      setIsLoding(false);
    }
  };
    
  return (
  <>
  <title>Sign in | Circle Post</title>
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top_left,_#eeedff_0%,_#f8f8fc_45%,_#ffffff_100%)] px-4 py-8 text-slate-900 sm:px-8 lg:flex lg:items-center lg:py-12">
      <main className="mx-auto grid w-full max-w-6xl items-center gap-8 lg:min-h-[620px] lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        <section className="relative flex min-h-[280px] items-center overflow-hidden rounded-[2rem] bg-[#eeedff] px-7 py-8 sm:px-10 lg:min-h-[620px] lg:flex-col lg:items-start lg:px-12 lg:py-12">
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/60 blur-3xl" />
          <div className="relative z-10 max-w-md lg:w-full">
            <div className="mb-8 inline-flex items-center gap-2 rounded-full bg-white/80 px-3.5 py-2 text-sm font-bold tracking-wide text-primary shadow-sm">
              <span className="h-2 w-2 rounded-full bg-primary" />
              Circl
            </div>
            <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              Welcome back
              <br />
              to your circle.
            </h1>
            <p className="mt-4 max-w-sm text-base leading-relaxed text-slate-600 sm:text-lg">
              Sign in to catch up with friends, share moments, and stay connected.
            </p>
          </div>
          <img
            src={character}
            alt="Person using a social media app"
            className="relative z-10 hidden h-[300px] w-full self-center object-contain lg:mt-auto lg:block"
          />
        </section>

        <section className="mx-auto w-full max-w-[520px] rounded-[1.75rem] border border-slate-200/80 bg-white p-6 shadow-[0_24px_70px_-35px_rgba(47,39,130,0.35)] sm:p-9">
          <div className="mb-8">
            <p className="mb-2 text-sm font-semibold text-primary">Good to see you</p>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900">Log in</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-500">
              Enter your details to continue to Circl.
            </p>
          </div>

          <form onSubmit={handleSubmit(HandleLogin)} className="grid gap-5" noValidate>
            {Fields.map((field) => (
              <label key={field.id} htmlFor={field.id} className="relative grid gap-2 text-sm font-semibold text-slate-700">
                {field.label}
                <input
                  {...register(field.name)}
                  type={field.name === "password" ? (show ? "text" : "password") : field.type}
                  id={field.id}
                  autoComplete={field.name === "email" ? "email" : "current-password"}
                  placeholder={field.placeholder}
                  aria-invalid={errors[field.name] ? "true" : "false"}
                  className={`input h-12 w-full rounded-xl border bg-slate-50 px-3 text-sm font-normal text-slate-800 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-4 ${
                    errors[field.name]
                      ? "border-error focus:border-error focus:ring-error/10"
                      : "border-slate-200 focus:border-primary focus:ring-primary/10"
                  } ${field.name === "password" ? "pe-12" : ""}`}
                />
                {field.name === "password" && pass && (
                  <button
                    type="button"
                    onClick={() => setShow(!show)}
                    aria-label={show ? "Hide password" : "Show password"}
                    className="absolute top-[2.35rem] end-3 flex h-6 w-6 cursor-pointer items-center justify-center text-slate-400 transition hover:text-primary"
                  >
                    {show ? <FaEye /> : <FaEyeSlash />}
                  </button>
                )}
                <ErrorMsg message={errors[field.name]?.message} />
              </label>
            ))}

            <button
              type="submit"
              disabled={isLoding}
              className="btn btn-primary mt-1 h-12 w-full rounded-xl text-sm font-semibold shadow-lg shadow-primary/20
                         disabled:bg-primary disabled:text-primary-content disabled:opacity-70
                         disabled:cursor-not-allowed disabled:pointer-events-auto disabled:shadow-lg"
            >
              {isLoding ? <FaSpinner className="animate-spin" /> : "Log in"}
            </button>

            <p className="text-center text-sm text-slate-500">
              New to Circl?{" "}
              <Link to="/register" className="font-semibold text-primary underline-offset-4 hover:underline">
                Create an account
              </Link>
            </p>
          </form>
        </section>
      </main>
    </div>
  </>
  );
}