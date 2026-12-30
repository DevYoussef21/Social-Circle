import { useQuery } from "@tanstack/react-query"
import axiosInstance from "../Axios/AxiosInstancets.ts"
import type { CommentsType } from "../types/Comments.type"


export default function usePostComments(id: string | undefined) {

  const GetAllComments = () => {
    return axiosInstance.get(`/posts/${id}/comments?page=1&limit=10`)
  }

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["AllComments", id],
    queryFn: GetAllComments,
    enabled: !!id,
    select: (data): CommentsType => data?.data?.data?.comments ?? []
  })

  return { comments: data, isLoading, isError, error }
}