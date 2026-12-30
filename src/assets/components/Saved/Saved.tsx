

import CardPosts from '../CardPosts/CardPosts'
import AsideNav from '../AsideNav/AsideNav'
import LoadingSpinner from '../loadingSpinner/LoadingSpinner'
import useSavedPosts from '../../../Hooks/useSavedPosts'

export default function Saved() {

  const {SavedPosts, isLoading, isError} = useSavedPosts()

  if(isLoading){
    return <LoadingSpinner />
  }

  if(isError){
    return <p>Something went wrong</p>
  }

  return <>
    <AsideNav />

    <div className=''>

    <div  className='py-8 w-full sm:w-[70%] md:w-[60%] lg:w-[45%] m-auto' >  
      
       <div className='rounded-2xl border border-slate-200 bg-white p-5 shadow-sm mb-5'>
        <h1 className='text-2xl font-extrabold text-slate-900'>
          Saved Posts
        </h1>

      

        <p className='mt-4 text-sm font-bold text-blue-600'>
          {SavedPosts?.length ?? 0} Saved Posts
        </p>
      </div>
</div>
<div className='py-8 w-full sm:w-[70%] md:w-[60%] lg:w-[60%] m-auto'>
  {(SavedPosts?.length ?? 0) > 0 ? (
    SavedPosts!.map((post) => (
      <CardPosts key={post._id} post={post} />
    ))
  ) : (
    <div className='rounded-xl border border-slate-200 bg-white p-8 text-center'>
      <h2 className='font-bold text-slate-800'>
        No Saved Posts Yet
      </h2>

      <p className='mt-2 text-sm text-slate-500'>
        Save posts and you will find them here.
      </p>
    </div>
  )}
</div>

    </div>
  </>
}
