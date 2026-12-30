import  { useRef, useState, type ChangeEvent } from 'react'
import { BsCamera } from "react-icons/bs";
import {  IoPeopleOutline } from 'react-icons/io5';
import { MdOutlineEmail, MdOutlineOpenWith } from 'react-icons/md';
import { GrDocumentText } from "react-icons/gr";
import { CiBookmark } from 'react-icons/ci';
import axiosInstance from '../../../Axios/AxiosInstancets.ts';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { PostsType } from '../../../types/posts.type';
import CardPosts from '../CardPosts/CardPosts';
import { Button, Modal } from '@heroui/react';
import { toast } from 'react-toastify';

import useProfilePosts from '../../../Hooks/useProfilePosts';
import useSavedPosts from '../../../Hooks/useSavedPosts';
import useProfileData from '../../../Hooks/useProfileData';





export default function Profile() {
      const queryClient=useQueryClient()
  
  const [isUploaded, setisUploaded] = useState<string | null>(null)
  const HandleImage=(e: ChangeEvent<HTMLInputElement>)=>{
const imag=e?.target?.files?.[0]
if(!imag){
  return
}
const path=URL.createObjectURL(imag)

setisUploaded(path)
  }

    const ImageInput=useRef<HTMLInputElement>(null)

      const returnData=()=>{

    const photo=ImageInput?.current?.files?.[0]

    const formdata=new FormData()
  
    if(photo){
      formdata.append("photo",photo)
    }
  
    return formdata
    

  

  }
const upload=()=>{
  return axiosInstance.put('/users/upload-photo',returnData())
}

const {mutate:uploadPhoto}=useMutation({
  mutationFn:upload ,
    onSuccess:()=>{
queryClient.invalidateQueries({
  queryKey:["AllPosts"]});
queryClient.invalidateQueries({
  queryKey:["details"]
});
queryClient.invalidateQueries({
  queryKey:["Profile"]
})
queryClient.invalidateQueries({
  queryKey:["ProfilePosts"]
})
  toast.success("change")

    },
    onError:()=>{
      toast.error("aaaaaaaaaaa")
    }

})



const [check,setCheck]=useState(true)

const { data } = useProfileData();
const {Posts} = useProfilePosts()
const {SavedPosts} = useSavedPosts()

  return (
    <>
  <title>      Profile | Circle Posts </title>
    <div className='pt-3 sm:space-y-6 w-full sm:w-[70%] md:w-[70%] lg:w-[65%] m-auto'>
      <section className='overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_2px_10px_rgba(15,23,42,.06)] sm:rounded-[28px]'>
<div className='group/cover relative h-44 bg-[linear-gradient(112deg,#0f172a_0%,#1e3a5f_36%,#2b5178_72%,#5f8fb8_100%)] sm:h-52 lg:h-60'>
  <div className='absolute inset-0 bg-[radial-gradient(circle_at_20%_24%,rgba(255,255,255,.14)_0%,rgba(255,255,255,0)_36%)]'></div>
        <div className='absolute inset-0 bg-[radial-gradient(circle_at_86%_12%,rgba(186,230,253,.22)_0%,rgba(186,230,253,0)_44%)]'></div>
        <div className='absolute -left-16 top-10 h-36 w-36 rounded-full bg-white/8 blur-3xl'></div>
        <div className='absolute right-8 top-6 h-48 w-48 rounded-full bg-[#c7e6ff]/10 blur-3xl'></div>
        <div className='absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/25 to-transparent'></div>
        <div className='pointer-events-none absolute right-2 top-2 z-10 flex max-w-[90%] flex-wrap items-center justify-end gap-1.5 opacity-100 transition duration-200 sm:right-3 sm:top-3 sm:max-w-none sm:gap-2 sm:opacity-0 sm:group-hover/cover:opacity-100 sm:group-focus-within/cover:opacity-100'>
        </div>
        <label htmlFor="" className='pointer-events-auto  hidden  cursor-pointer items-center gap-1 rounded-lg bg-black/45 px-2 py-1 text-[11px] font-bold text-white backdrop-blur transition hover:bg-black/60 sm:gap-1.5 sm:px-3 sm:py-1.5 sm:text-xs'>
        <BsCamera  height="13" width="13" />

        Add cover
        <input type="file" className='hidden' accept='image/*' />
        </label></div>
        <div className='relative -mt-12 px-3 pb-5 sm:-mt-16 sm:px-8 sm:pb-6'>
          <div className='rounded-3xl border border-white/60 bg-white/92 p-5  backdrop-blur-xl sm:p-7'>
          <div className='flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between'>
            <div className='min-w-0'>
              <div className='flex items-end gap-4'>
                <div className='group/avatar relative shrink-0'>
                <button className='cursor-zoom-in rounded-full'>
                  <img src={isUploaded ||data?.photo}className='h-28 w-28 rounded-full border-4 border-white object-cover shadow-md ring-2 ring-[#dbeafe]' alt="" />
                </button>
                <button className='absolute bottom-1 left-1 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white text-[#1877f2] opacity-100 shadow-sm ring-1 ring-slate-200 transition duration-200 hover:bg-slate-50 sm:opacity-0 sm:group-hover/avatar:opacity-100 sm:group-focus-within/avatar:opacity-100'>
                <MdOutlineOpenWith />

                
                </button>
                <label  htmlFor="myPhoto" className='absolute bottom-1 right-1 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#1877f2] text-white opacity-100 shadow-sm transition duration-200 hover:bg-[#166fe5] sm:opacity-0 sm:group-hover/avatar:opacity-100 sm:group-focus-within/avatar:opacity-100'>
                    <BsCamera  height="13" width="13" />
                            <input id='myPhoto' ref={ImageInput}  onChange={HandleImage} type="file" 
                         className='hidden' accept='image/*' />
                </label>
                    <Modal isOpen={!!isUploaded} onOpenChange={() => setisUploaded(null)}>
                    
                      <Modal.Backdrop  className="  " >
                        <Modal.Container>
                          <Modal.Dialog className="w-full sm:max-w-[550px]">
                            <Modal.CloseTrigger />
                            <Modal.Header className=" border-b  border-slate-200 ">
                        
                              <Modal.Heading className=" pb-2">Adjust profile photo
</Modal.Heading>
                            </Modal.Header>
                            <Modal.Body>
                              <div className="mx-auto w-full max-w-[340px] overflow-x-auto pb-1">
           <div className=' h-[320px] w-[320px] touch-none overflow-hidden rounded-2xl bg-slate-100 ring-1 ring-slate-200'>
            <img src={isUploaded ?? undefined }className='pointer-events-none  left-1/2 top-1/2 select-none' alt={data?.name} />
           </div>
                
                                
                              </div>
                            </Modal.Body>
                            <Modal.Footer>
                              <Button  onClick={()=> uploadPhoto() }  className="w-full" slot="close">
                                Continue
                              </Button>
                            </Modal.Footer>
                          </Modal.Dialog>
                        </Modal.Container>
                      </Modal.Backdrop>
                    </Modal>
                  
                </div>
                <div className='min-w-0 pb-1'>

                  <h2 className='truncate text-2xl font-black tracking-tight text-slate-900 sm:text-4xl'>
                    {data?.name}
                  </h2>
                  <p className='mt-1 text-lg font-semibold text-slate-500 sm:text-xl'>
                    @{data?.username}
                  </p>
                  <div className='mt-3 inline-flex items-center gap-2 rounded-full border border-[#d7e7ff] bg-[#eef6ff] px-3 py-1 text-xs font-bold text-[#880bd0]'>
                    Circle Posts member
                  </div>
                </div>

              </div>
            </div>
            <div className='grid w-full grid-cols-3 gap-2 lg:w-[520px]'>
              <div className='rounded-2xl border border-slate-200 bg-white px-3 py-3 text-center sm:px-4 sm:py-4'>
                <p className='text-[11px] font-bold uppercase tracking-wide text-slate-500 sm:text-xs'>
                  Followers
                </p>
                <p className='mt-1 text-2xl font-black text-slate-900 sm:text-3xl'>{data?.followersCount}</p>
              </div>
                <div className='rounded-2xl border border-slate-200 bg-white px-3 py-3 text-center sm:px-4 sm:py-4'>
                <p className='text-[11px] font-bold uppercase tracking-wide text-slate-500 sm:text-xs'>
                  Following
                </p>
                <p className='mt-1 text-2xl font-black text-slate-900 sm:text-3xl'>{data?.followingCount}</p>
              </div>
                <div className='rounded-2xl border border-slate-200 bg-white px-3 py-3 text-center sm:px-4 sm:py-4'>
                <p className='text-[11px] font-bold uppercase tracking-wide text-slate-500 sm:text-xs'>
                  Bookmarks


                </p>
                <p className='mt-1 text-2xl font-black text-slate-900 sm:text-3xl'>{data?.bookmarksCount}</p>
              </div>
            </div>
          </div>
          <div className='mt-5 grid gap-4 lg:grid-cols-[1.3fr_.7fr]'>
            <div className='rounded-2xl border border-slate-200 bg-slate-50 p-4'>
              <h3 className='text-sm font-extrabold text-slate-800'>
                About
              </h3>
              <div className='mt-3 space-y-2 text-sm text-slate-600'>
                <p className='flex items-center gap-2' > <MdOutlineEmail />
{data?.email}</p>
                <p className='flex items-center gap-2'>
                  <IoPeopleOutline />

Active on Circle Posts
                </p>
              </div>
            </div>
            <div className='grid gap-3 sm:grid-cols-2 lg:grid-cols-1'>
              <div className='rounded-2xl border border-[#dbeafe] bg-[#f6faff] px-4 py-3'>
                <p className='text-xs font-bold uppercase tracking-wide text-[#1f4f96]'>
                  My posts
                </p>
                <p className='mt-1 text-2xl font-black text-slate-900'>{Posts?.length ?? 0}</p>
              </div>
            <div className='rounded-2xl border border-[#dbeafe] bg-[#f6faff] px-4 py-3'>
                <p className='text-xs font-bold uppercase tracking-wide text-[#1f4f96]'>
Saved posts                </p>
                <p className='mt-1 text-2xl font-black text-slate-900'>{data?.bookmarksCount}</p>
              </div>
            </div>
          </div>
          
          </div>
        </div>
      
      </section>
      <section className='space-y-4'>
        <div className='flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm'>
          <div className='grid w-full grid-cols-2 gap-2 rounded-xl bg-slate-100 p-1.5 sm:inline-flex sm:w-auto sm:gap-0'>
            <button onClick={()=>setCheck(true)} className={` cursor-pointer  inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-bold transition${check? ' text-[#1877f2]  bg-white' : 'text-slate-600 hover:text-slate-900' }    shadow-sm`}>
          <GrDocumentText />
    My Posts
            </button>
            <button onClick={()=>{setCheck(false)}} className={`cursor-pointer inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-bold transition ${!check? ' text-[#1877f2]  bg-white' : 'text-slate-600 hover:text-slate-900' }   `}>
              <CiBookmark />

              Saved
            </button>
          </div>
          <span className='rounded-full bg-[#e7f3ff] px-3 py-1 text-xs font-bold text-[#1877f2]'> {check
  ? (Posts?.length ?? 0)
  : (SavedPosts?.length ?? 0)
}</span>
        </div>
{check ? (
  (Posts?.length ?? 0) > 0 ? (
    Posts!.map((post: PostsType) => (
      <CardPosts key={post._id} post={post} />
    ))
  ) : (
    <div className="mt-2">
      <p className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-500">
        You have not posted yet.
      </p>
    </div>
  )
) : (
  (SavedPosts?.length ?? 0) > 0 ? (
    SavedPosts!.map((post: PostsType) => (
      <CardPosts key={post._id} post={post} />
    ))
  ) : (
    <div className="mt-2">
      <p className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-500">
        No saved posts yet.
      </p>
    </div>
  )
)}
      </section>
    </div>

    </>
  )
}
