
import { useContext } from 'react'
import axiosInstance from '../Axios/AxiosInstancets.ts'
import { UserContext } from '../context/UserContext'
import { useQuery } from '@tanstack/react-query'
import type { PostsType } from '../types/posts.type'

export default function useProfilePosts() {

  const {myId} = useContext(UserContext)

  const ProfilePost = () => {
    return axiosInstance.get(`/users/${myId}/posts`)
  }

  const {data:Posts, isLoading, isError} = useQuery({
    queryKey:["ProfilePosts", myId],
    queryFn:ProfilePost,
    enabled: !!myId,
    staleTime: 30000,
    select: (data): PostsType[] => data?.data?.data?.posts
  })

  return {Posts, isLoading, isError}
}
