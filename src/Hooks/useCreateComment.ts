import { useMutation, useQueryClient } from '@tanstack/react-query'

import { toast } from 'react-toastify'
import axiosInstance from '../Axios/AxiosInstancets.ts'

export default function useCreateComment() {

  const queryClient = useQueryClient()

  const CreateComment = (data: {
    postId: string
    formData: FormData
  }) => {
    return axiosInstance.post(
      `/posts/${data.postId}/comments`,
      data.formData
    )
  }

  const { mutate, isPending } = useMutation({
    mutationFn: CreateComment,

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["AllComments"] })
      queryClient.invalidateQueries({ queryKey: ["AllPosts"] })

      toast.success("Comment added successfully")
    },

    onError: () => {
      toast.error("Failed to add comment")
    }
  })

  return { CreateComment: mutate, isPending }
}