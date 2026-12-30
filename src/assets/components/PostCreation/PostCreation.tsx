import { MdOutlinePublic } from "react-icons/md";
import { FaPhotoFilm } from "react-icons/fa6";
import { FaRegSmileWink } from "react-icons/fa";
import { RiSendInsLine } from "react-icons/ri";
import { IoClose } from "react-icons/io5";
import { useRef, useState, type ChangeEvent } from "react";

import useCreatePost from "../../../Hooks/useCreatePost";
import useProfileData from "../../../Hooks/useProfileData";

export default function PostCreation() {

  const [isUploaded, setisUploaded] = useState<string | null>(null)
  const [isWritten, setIsWritten] = useState(false);
  const HandleImage=(e: ChangeEvent<HTMLInputElement>)=>{
const imag=e?.target?.files?.[0]
if(!imag){
  return
}
const path=URL.createObjectURL(imag)

setisUploaded(path)
  }
  const TextInput=useRef<HTMLTextAreaElement>(null)
    const ImageInput=useRef<HTMLInputElement>(null)
  const returnData=()=>{
  const body=TextInput?.current?.value
    const image=ImageInput?.current?.files?.[0]

    const formdata=new FormData()
    if(body){
      formdata.append("body",body)
      console.log(body)
    }
    if(image){
      formdata.append("image",image)
    }
  
    return formdata
    

  

  }

const {mutate, reset, isPending} = useCreatePost()

const { data: currentUser } = useProfileData();
  return (
  <>
    <div className="py-8 w-full sm:w-[70%] md:w-[60%] lg:w-[45%] m-auto" >
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="mb-3 flex items-start gap-3" >
          <img src={currentUser?.photo} className="h-11 w-11 rounded-full object-cover" alt={currentUser?.name} />
          <div className="flex-1">
            <p className="text-base font-extrabold text-slate-900">
              {currentUser?.name}
            </p>
            <div className="mt-1 inline-flex items-center gap-2 rounded-full bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-700">
              <MdOutlinePublic width="12" height="12" />
                    <select name="" className="bg-transparent outline-none" id="">
                      <option value="Public">Public</option>
                        <option value="Followers">Followers</option>
                          <option value="Only me">Only me</option>
                    </select>
            </div>
          </div>
        </div>
        <div className="relative">
          <textarea ref={TextInput}   onChange={(e) => setIsWritten(!!e.target.value.trim())} rows={4} placeholder={`What's on your mind, ${currentUser?.name}?`} name="" className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-[17px] leading-relaxed text-slate-800 outline-none transition focus:border-[#1877f2] focus:bg-white" id=""></textarea>
          {isUploaded&&<div className="relative mt-2">
               <img
          alt="Indie Hackers community"
          className="pointer-events-none aspect-square w-full rounded-2xl object-cover select-none"
          loading="lazy"
          src={isUploaded}
        />
        <button onClick={() => {
  setisUploaded(null);

  if (ImageInput.current) {
    ImageInput.current.value = "";
  }
}} className="absolute cursor-pointer right-2 top-2 rounded-full bg-black/60 p-1 text-white backdrop-blur-sm">
        <IoClose height={16} width={16}   />


        </button>
          </div>}
        </div>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3" >

          <div className="relative flex items-center gap-2">
                
            <label htmlFor="image" className="flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100">
              <FaPhotoFilm className="lucide lucide-image text-emerald-600" width={18} height={18} />
                  <span className="hidden sm:inline">
                    Photo/video
                  </span>
                  <input ref={ImageInput} multiple onChange={HandleImage} hidden type="file"  id="image" />
            </label>
            <button className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100">
             <FaRegSmileWink width={18} height={18} className="lucide lucide-smile text-amber-500" />


              <span className="hidden sm:inline">
                Feeling/activity
              </span>
            </button>
          </div>

          <div className="flex items-center gap-3">
            <button disabled={(!isUploaded && !isWritten) || isPending} onClick={() => {
  mutate(returnData(), {
    onSuccess: () => {

      if (TextInput.current) {
        TextInput.current.value = "";
      }

      if (ImageInput.current) {
        ImageInput.current.value = "";
      }

      setIsWritten(false);
      setisUploaded(null);

      reset();
    }
  });
}}   className={`flex items-center gap-2 rounded-lg ${
    !isUploaded && !isWritten
      ? "cursor-not-allowed"
      : "cursor-pointer"
  } bg-[#1877f2] px-5 py-2 text-sm font-extrabold text-white shadow-sm transition-colors hover:bg-[#166fe5] disabled:opacity-60`} >
              Post
              <RiSendInsLine width={16} height={16} className="lucide lucide-send" />

            </button>
          </div>
        </div>
      </div>
      
    </div>
    </>
  )
}
