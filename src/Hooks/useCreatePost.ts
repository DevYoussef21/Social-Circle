
import { useMutation, useQueryClient } from '@tanstack/react-query'

import { toast } from 'react-toastify'
import axiosInstance from '../Axios/AxiosInstancets.ts'

export default function useCreatePost() {

  const queryClient = useQueryClient()

  const PostData = (formdata: FormData) => {
    return axiosInstance.post("/posts", formdata)
  }

  const {mutate, isPending, reset} = useMutation({
    mutationFn: PostData,

    onSuccess: () => {

      queryClient.invalidateQueries({
        queryKey: ["AllPosts"]
      })

      queryClient.invalidateQueries({
        queryKey: ["ProfilePosts"]
      })

      toast.success("Post Created")
    },

    onError: () => {
      toast.error("Something went wrong")
    }
  })

  return {mutate, isPending, reset}
}
