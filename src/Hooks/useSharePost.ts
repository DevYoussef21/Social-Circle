
import { useMutation, useQueryClient } from '@tanstack/react-query'

import { toast } from 'react-toastify'
import axiosInstance from '../Axios/AxiosInstancets.ts'

export default function useSharePost() {

  const queryClient = useQueryClient()

  const SharePost = (data: {id: string, formData: FormData}) => {
    return axiosInstance.post(
      `/posts/${data.id}/share`,
      data.formData
    )
  }

  const {mutate: ShareIt, isPending} = useMutation({
    mutationFn: SharePost,

onSuccess: (response) => {
  console.log("Share Response:", response.data);

  queryClient.invalidateQueries({ queryKey: ["AllPosts"] });
  queryClient.invalidateQueries({ queryKey: ["details"] });
  queryClient.invalidateQueries({ queryKey: ["ProfilePosts"] });
  queryClient.invalidateQueries({ queryKey: ["Save"] });

  toast.success("Shared");
},
    onError: () => {
      toast.error("Post already shared")
    }
  })

  return {ShareIt, isPending}
}
