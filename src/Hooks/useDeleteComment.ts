import { useMutation, useQueryClient } from '@tanstack/react-query'

import { toast } from 'react-toastify'
import axiosInstance from '../Axios/AxiosInstancets.ts'

export default function useDeleteComment() {

  const queryClient = useQueryClient()

  const DeleteComment = (data: { postId: string, commentId: string }) => {
    return axiosInstance.delete(
      `/posts/${data.postId}/comments/${data.commentId}`
    )
  }

  const { mutate: DeleteCommenting, isPending } = useMutation({
    mutationFn: DeleteComment,

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["AllComments"] })
      queryClient.invalidateQueries({ queryKey: ["details"] })

      toast.success("Comment deleted successfully")
    },

    onError: () => {
      toast.error("Failed to delete comment")
    }
  })

  return { DeleteCommenting, isPending }
}