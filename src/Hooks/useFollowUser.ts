import { useMutation, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "../Axios/AxiosInstancets.ts";
import { toast } from "react-toastify";

export default function useFollowUser() {
  const queryClient = useQueryClient();

  const FollowUser = (userId: string) => {
    return axiosInstance.put(`/users/${userId}/follow`);
  };

  const { mutate: Follow, isPending } = useMutation({
    mutationFn: FollowUser,

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["Suggestions"] });
      queryClient.invalidateQueries({ queryKey: ["Profile"] });
      queryClient.invalidateQueries({
  queryKey: ["UserProfile"]
});
      toast.success("Follow status updated successfully");
    },

    onError: () => {
      toast.error("Failed to follow user");
    },
  });

  return { Follow, isPending };
}