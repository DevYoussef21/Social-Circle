
import { useMutation, useQueryClient } from '@tanstack/react-query'

import { toast } from 'react-toastify'
import axiosInstance from '../Axios/AxiosInstancets.ts'

export default function useUpdatePost() {

  const queryClient = useQueryClient()

  const UpdatePost = (data: {id: string, formData: FormData}) => {
    return axiosInstance.put(`/posts/${data.id}`, data.formData)
  }

  const {mutate, isPending} = useMutation({
    mutationFn: UpdatePost,

    onSuccess: () => {

      queryClient.invalidateQueries({
        queryKey: ["AllPosts"]
      })

      queryClient.invalidateQueries({
        queryKey: ["ProfilePosts"]
      })

      queryClient.invalidateQueries({
        queryKey: ["Save"]
      })

      queryClient.invalidateQueries({
        queryKey: ["details"]
      })

      setTimeout(() => {
        toast.success("Post updated successfully")
      }, 0)
    },

    onError: () => {
      toast.error("Failed to update post")
    }
  })

  return {mutate, isPending}
}
