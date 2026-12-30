import { MdOutlinePhoto } from "react-icons/md";
import { LuSendHorizontal } from "react-icons/lu";
import {  FaRegSmile } from "react-icons/fa";
import { useForm } from "react-hook-form";

import { useId } from "react";
import useCreateComment from "../../../Hooks/useCreateComment";
export default function CreationComments({postId ,postImage}:{postId  :string , postImage : string}) {
  const photoInputId=useId()

  const form=useForm({
    defaultValues:{
      content:"",
      image:""
    }
  })
  const HandleValues = (values:{content:string ,image:string } )=>{
    
    const formdata = new FormData();

  const content = values?.content;
  const image = values?.image?.[0];

  if (!content && !image) {
    return;
  }

  if (content) {
    formdata.append("content", content);
  }

  if (image) {
    formdata.append("image", image);
  }

  CreateComment(
    {
      postId,
      formData: formdata
    },
    {
      onSuccess: () => {
        reset();
      }
    }
  );

  }


  const {register,handleSubmit , reset}=form

const { CreateComment, isPending } = useCreateComment();

  
  return (
    <>
    <div className="m-3" >
  <form onSubmit={handleSubmit(HandleValues)} action="">
    <div className="flex items-start gap-2">
    <img src={postImage} className="h-9 w-9 rounded-full object-cover" alt="" />
    <div className="w-full rounded-2xl border border-slate-200 bg-[#f0f2f5] px-2.5 py-1.5 focus-within:border-[#c7dafc] focus-within:bg-white">
      <textarea {...register("content")}  rows={1} placeholder="Comment as Youssef Wael..." className="max-h-[140px] min-h-[40px] w-full resize-none bg-transparent px-2 py-1.5 text-sm leading-5 outline-none placeholder:text-slate-500" ></textarea>
      <div className="mt-1 flex items-center justify-between">
       <div className="flex items-center gap-1">
        <label htmlFor={photoInputId} className="inline-flex cursor-pointer items-center justify-center rounded-full p-2 text-slate-500 transition hover:bg-slate-200 hover:text-emerald-600">
<MdOutlinePhoto width="16" height="16" />

<input 
hidden
  {...register("image")}
  type="file"
  accept="image/*"
  id={photoInputId}
/>

        </label>
        <button className="inline-flex items-center justify-center rounded-full p-2 text-slate-500 transition hover:bg-slate-200 hover:text-amber-500">
          <FaRegSmile />

        </button>
       </div>
<button    disabled={isPending} type="submit"  className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#1877f2] text-white shadow-sm transition hover:bg-[#166fe5] disabled:cursor-not-allowed disabled:bg-[#9ec5ff] disabled:opacity-100">
<LuSendHorizontal />

</button>
      </div>
    </div>
  </div>
  </form>
</div>  
    </>
  )
}
