import { useMutation, useQueryClient } from '@tanstack/react-query'

import { toast } from 'react-toastify'
import axiosInstance from '../Axios/AxiosInstancets.ts'

export default function useUpdateComment() {

  const queryClient = useQueryClient()

  const UpdateComment = (data: {
    postId: string
    commentId: string
    formData: FormData
  }) => {
    return axiosInstance.put(
      `/posts/${data.postId}/comments/${data.commentId}`,
      data.formData
    )
  }

  const { mutate: updateComm, isPending } = useMutation({
    mutationFn: UpdateComment,

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["AllComments"] })
      queryClient.invalidateQueries({ queryKey: ["details"] })

      toast.success("Comment updated successfully")
    },

    onError: () => {
      toast.error("Failed to update comment")
    }
  })

  return { updateComm, isPending }
}