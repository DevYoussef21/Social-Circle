import { useQuery } from "@tanstack/react-query";
import axiosInstance from "../Axios/AxiosInstancets.ts";



export default function useProfileData() {
  const GetProfileData = () =>
    axiosInstance.get("/users/profile-data");

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["Profile"],
    queryFn: GetProfileData,
    select: (data) => data?.data?.data?.user,
  });

  return { data, isLoading, isError, error };
}