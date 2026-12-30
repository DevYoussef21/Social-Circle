
import { useQuery } from '@tanstack/react-query'
import axiosInstance from '../Axios/AxiosInstancets.ts'
import type { PostsType } from '../types/posts.type'


export default function useAllPosts() {

  const GetAllPosts = () => {
    return axiosInstance.get("/posts")
  }

  const {data, isLoading, isError, error} = useQuery({
    queryKey:["AllPosts"],
    queryFn:GetAllPosts,
    staleTime:8000,
    select: (data): PostsType[] => data?.data?.data?.posts
  })

  return {data, isLoading, isError, error}
}
