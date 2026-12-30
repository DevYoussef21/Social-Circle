import { useQuery } from "@tanstack/react-query";
import axiosInstance from "../Axios/AxiosInstancets.ts";

export default function useUserProfile(id: string | undefined) {
  const getUserProfile = () => {
    return axiosInstance.get(`/users/${id}/profile`);
  };

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["UserProfile", id],
    queryFn: getUserProfile,
    enabled: !!id,
    select: (data) => data?.data?.data,
  });

  return {
    userData: data?.user,
    isFollowing: data?.isFollowing,
    isLoading,
    isError,
    error,
  };
}