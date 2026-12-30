
import { useMutation, useQueryClient } from '@tanstack/react-query'

import { toast } from 'react-toastify'
import axiosInstance from '../Axios/AxiosInstancets.ts'

export default function useLikePost() {

  const queryClient = useQueryClient()

  const LikePost = (id: string) => {
    return axiosInstance.put(`/posts/${id}/like`)
  }

  const {mutate, isPending} = useMutation({
    mutationFn: LikePost,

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

    },

    onError: () => {
      toast.error("Something went wrong")
    }
  })

  return {LikeAndUnlike: mutate, isPending}
}
