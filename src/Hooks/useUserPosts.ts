import { useQuery } from "@tanstack/react-query";
import axiosInstance from "../Axios/AxiosInstancets.ts";
import type { PostsType } from "../types/posts.type";

export default function useUserPosts(id: string | undefined) {
  const getUserPosts = () => {
    return axiosInstance.get(`/users/${id}/posts`);
  };

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["UserPosts", id],
    queryFn: getUserPosts,
    enabled: !!id,
    select: (data): PostsType[] => data?.data?.data?.posts,
  });

  return { Posts: data, isLoading, isError, error };
}