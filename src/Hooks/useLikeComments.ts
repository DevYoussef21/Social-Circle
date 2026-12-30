
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'react-toastify'
import axiosInstance from '../Axios/AxiosInstancets.ts'

export default function useLikeComments() {

  const queryClient = useQueryClient()

  const LikeComment = ({ postId, id }: {
    postId: string
    id: string
  }) => {
    return axiosInstance.put(`/posts/${postId}/comments/${id}/like`)
  }

  const { mutate, isPending , variables} = useMutation({
    mutationFn: LikeComment,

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


  queryClient.invalidateQueries({
    queryKey: ["AllComments"]
  })

},

    onError: () => {
      toast.error("Something went wrong")
    }
  })

  return {
    LikeAndUnlikeComment: mutate,
    isPending , variables
  }
}
