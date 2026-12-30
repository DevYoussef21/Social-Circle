

import CardPosts from '../CardPosts/CardPosts'
import AsideNav from '../AsideNav/AsideNav'
import LoadingSpinner from '../loadingSpinner/LoadingSpinner'
import useProfilePosts from '../../../Hooks/useProfilePosts'

export default function MyPosts() {

  const {Posts, isLoading, isError} = useProfilePosts()

  if(isLoading){
    return <LoadingSpinner />
  }

  if(isError){
    return <p>Something went wrong</p>
  }

  return <>
    <AsideNav />

    <div className='py-8 w-full sm:w-[70%] md:w-[70%] lg:w-[50%] m-auto'>

      <div className='rounded-2xl border border-slate-200 bg-white p-5 shadow-sm mb-5'>
        <h1 className='text-2xl font-extrabold text-slate-900'>
          My Posts
        </h1>

        <p className='mt-1 text-sm text-slate-500'>
          All your posts in one place.
        </p>

        <p className='mt-4 text-sm font-bold text-blue-600'>
          {Posts?.length ?? 0} Posts
        </p>
      </div>

{(Posts?.length ?? 0) > 0 ? (
  Posts!.map((post) => (
    <CardPosts key={post._id} post={post} />
  ))
) : (
  <div className='rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-500'>
    You have not posted yet.
  </div>
)}

    </div>
  </>
}
