import { useQuery } from "@tanstack/react-query"
import axiosInstance from "../Axios/AxiosInstancets.ts"
import type { PostsType } from "../types/posts.type"



export default function useSinglePost(id: string | undefined) {

  const GetSinglePost = () => {
    return axiosInstance.get(`/posts/${id}`)
  }

  const { data, isError, isLoading, error } = useQuery({
    queryKey: ["details", id],
    queryFn: GetSinglePost,
    enabled: !!id,
    select: (data): PostsType => data?.data?.data?.post
  })

  return { data, isError, isLoading, error }
}