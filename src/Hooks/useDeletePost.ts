
import { useMutation, useQueryClient } from '@tanstack/react-query'

import { toast } from 'react-toastify'
import axiosInstance from '../Axios/AxiosInstancets.ts'

export default function useDeletePost() {

  const queryClient = useQueryClient()

  const DeletePost = (id: string) => {
    return axiosInstance.delete(`/posts/${id}`)
  }

  const {mutate: Deleteing, isPending} = useMutation({
    mutationFn: DeletePost,

    onSuccess: () => {

      queryClient.invalidateQueries({
        queryKey: ["AllPosts"]
      })

      queryClient.invalidateQueries({
        queryKey: ["details"]
      })

      queryClient.invalidateQueries({
        queryKey: ["Profile"]
      })

      queryClient.invalidateQueries({
        queryKey: ["ProfilePosts"]
      })

      queryClient.invalidateQueries({
        queryKey: ["Save"]
      })

      toast.success("Post deleted successfully")
    },

    onError: () => {
      toast.error("Failed to delete post")
    }
  })

  return {Deleteing, isPending}
}
