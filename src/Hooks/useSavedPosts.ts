
import { useContext } from 'react'
import axiosInstance from '../Axios/AxiosInstancets.ts'
import { UserContext } from '../context/UserContext'
import { useQuery } from '@tanstack/react-query'
import type { PostsType } from '../types/posts.type'

export default function useSavedPosts() {

  const {myId} = useContext(UserContext)

  const ProfilePostBookMark = () => {
    return axiosInstance.get('/users/bookmarks')
  }

  const {data:SavedPosts, isLoading, isError} = useQuery({
    queryKey:["Save", myId],
    queryFn:ProfilePostBookMark,
    enabled: !!myId,
    staleTime:30000,
    select: (data): PostsType[] => data?.data?.data?.bookmarks
  })

  return {SavedPosts, isLoading, isError}
}
