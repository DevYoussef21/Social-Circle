import { useQuery } from "@tanstack/react-query";
import axiosInstance from "../Axios/AxiosInstancets.ts";

export default function useUnreadCount() {
  const GetUnreadCount = () => {
    return axiosInstance.get("/notifications/unread-count");
  };

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["UnreadCount"],
    queryFn: GetUnreadCount,
    select: (data) => data.data.data.unreadCount,
  });

  return { UnreadCount: data, isLoading, isError, error };
}