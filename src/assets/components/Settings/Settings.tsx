import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { IoKeyOutline } from "react-icons/io5";
import z from "zod";
import axiosInstance from "../../../Axios/AxiosInstancets.ts";
import { useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { FaSpinner } from "react-icons/fa";

const schema = z.object({
  password: z.string().min(1, "password is required"),
  newPassword:z.string().regex(/(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/,"Use 8+ characters with upper, lower, number and a symbol"),
});

type LoginValue = z.infer<typeof schema>;
export default function Settings() {



  const ChangePassword=(values:{password:string ,newPassword:string})=>{
    return axiosInstance.patch('/users/change-password',values)
  }

  const {mutate,isPending}=useMutation({
    mutationFn:ChangePassword ,
    onSuccess:()=>{
            toast.success("change");
            reset()
    },
    onError:()=>{
      toast.error("nooo")
    }
  })

    const form = useForm<LoginValue>({
      defaultValues: {
        password: "",
        newPassword: "",
      },
      resolver: zodResolver(schema),
      mode: "all",
    });
    
  const { register, handleSubmit ,reset } = form;
  // const pass = watch("password");
    const HandleChangePassword = async (values: LoginValue) => {
    
      mutate(values)
    
    };
  return (
    <>
      <div className="mx-auto pt-2 max-w-2xl">
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6" >
          <div className="mb-5 flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#e7f3ff] text-[#1877f2]">
              <IoKeyOutline width="18" height="18" />

            </span>
            <div>
              <h1 className="text-xl font-extrabold text-slate-900 sm:text-2xl">
                Change Password
              </h1>
              <p className="text-sm text-slate-500">Keep your account secure by using a strong password.</p>
            </div>
          </div>

          <form onSubmit={handleSubmit(HandleChangePassword)} action="">
              <label htmlFor="" className="block">
              <span className="mb-1.5 block text-sm font-bold text-slate-700">
Current password
              </span>
              <input   {...register("password")} placeholder="Enter your Current password" name="password" type="password" className="w-full rounded-xl border bg-slate-50 px-3 py-2.5 text-sm text-slate-800 outline-none transition border-slate-200 focus:border-[#1877f2] focus:bg-white" />
              
            </label>
            <label htmlFor="" className="block">
              <span className="mb-1.5 block text-sm font-bold text-slate-700">
                New password
              </span>
              <input  {...register("newPassword")} placeholder="Enter new password" name="newPassword" type="password" className="w-full rounded-xl border bg-slate-50 px-3 py-2.5 text-sm text-slate-800 outline-none transition border-slate-200 focus:border-[#1877f2] focus:bg-white" />
              <span className="mt-1 block text-xs text-slate-500">
                At least 8 characters with uppercase, lowercase, number, and special character.
              </span>
            </label>
            <button    disabled={isPending}  type="submit" className="inline-flex w-full mt-2 items-center justify-center rounded-xl bg-[#1877f2] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#166fe5] disabled:cursor-not-allowed disabled:opacity-60">
                {isPending ? <FaSpinner className="animate-spin" /> : "  Update password"}
            </button>
          </form>
        </section>
      </div>
    </>
  )
}
