
import { useMutation, useQueryClient } from '@tanstack/react-query'

import { toast } from 'react-toastify'
import axiosInstance from '../Axios/AxiosInstancets.ts'

export default function useBookmarkPost() {

  const queryClient = useQueryClient()

  const BookmarkPost = (data: {id: string, bookmarked: boolean}) => {
    return axiosInstance.put(`/posts/${data.id}/bookmark`)
  }

  const {mutate, isPending} = useMutation({
    mutationFn: BookmarkPost,

    onSuccess: (_, variables) => {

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
        queryKey: ["Profile"]
      })

      queryClient.invalidateQueries({
        queryKey: ["details"]
      })
            queryClient.invalidateQueries({
        queryKey: ["UserPosts"]
      })
                queryClient.invalidateQueries({
        queryKey: ["UserProfile"]
      })

      if(variables.bookmarked){
        toast.success("Unsave")
      }else{
        toast.success("Save")
      }
    },

    onError: () => {
      toast.error("Something went wrong")
    }
  })

  return {BookmarkAndUnbookmark: mutate, isPending}
}
