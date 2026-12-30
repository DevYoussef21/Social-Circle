
import { useQuery } from "@tanstack/react-query";
import { FiUsers, FiSearch, FiUserPlus } from "react-icons/fi";
import axiosInstance from "../../../Axios/AxiosInstancets.ts";
import { Link } from "react-router-dom";
import useFollowUser from "../../../Hooks/useFollowUser";

interface SuggestionType {
  _id: string;
  name: string;
  username: string;
  photo: string;
  mutualFollowersCount: number;
  followersCount: number;
}

export default function SuggestedFriends() {
const { Follow, isPending } = useFollowUser();
  const getSuggestions = () => {
    return axiosInstance.get("/users/suggestions?limit=10");
  };

  const { data, isLoading, isError } = useQuery({
    queryKey: ["Suggestions"],
    queryFn: getSuggestions,
    select: (response) => response.data.data.suggestions,
  });

  return (
    <aside className="fixed right-6 top-20 z-40 hidden max-h-[calc(100vh-6rem)] w-[300px] overflow-y-auto rounded-2xl border border-slate-200 bg-white p-4 shadow-sm xl:block">

      <div className="mb-4 flex items-center justify-between">
        <h2 className="flex items-center gap-2 text-base font-extrabold text-slate-900">
          <FiUsers className="h-5 w-5 text-blue-600" />
          Suggested Friends
        </h2>

        <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-bold text-slate-600">
          {data?.length ?? 0}
        </span>
      </div>

      <label className="mb-4 flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 focus-within:border-blue-500">
        <FiSearch className="h-4 w-4 text-slate-400" />

        <input
          type="search"
          placeholder="Search friends..."
          aria-label="Search friends"
          className="w-full bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
        />
      </label>

      <div className="space-y-3">

        {isLoading && (
          <p className="py-4 text-center text-sm text-slate-500">
            Loading suggestions...
          </p>
        )}

        {isError && (
          <p className="py-4 text-center text-sm text-red-500">
            Failed to load suggestions.
          </p>
        )}

        {data?.slice(0, 5).map((user: SuggestionType) => (

          <div
            key={user._id}
            className="rounded-xl border border-slate-200 p-3 transition hover:border-blue-200"
          >

            <div className="flex items-center gap-2">

              <img
                src={user.photo}
                alt={user.name}
                className="h-10 w-10 shrink-0 rounded-full bg-slate-200 object-cover"
              />

              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-bold text-slate-900">
                  {user.name}
                </p>

                <p className="truncate text-xs text-slate-500">
                  @{user.username}
                </p>
              </div>

          <button
  type="button"
  onClick={() => Follow(user._id)}
  disabled={isPending}
  className="flex shrink-0 items-center gap-1 rounded-full bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-600 transition-colors hover:bg-blue-100 disabled:opacity-50"
>
  <FiUserPlus className="h-3.5 w-3.5" />
  Follow
</button>

            </div>

            <span className="mt-2 inline-block rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-600">
              {user.followersCount.toLocaleString()} followers
            </span>

            {user.mutualFollowersCount > 0 && (
              <p className="mt-1 text-xs text-slate-500">
                {user.mutualFollowersCount} mutual followers
              </p>
            )}

          </div>

        ))}

        {!isLoading && !isError && data?.length === 0 && (
          <p className="py-4 text-center text-sm text-slate-500">
            No suggestions available.
          </p>
        )}

      </div>

      <Link 
      to={"/suggestions"}
        type="button"
        className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-bold text-slate-700 transition hover:bg-slate-100"
      >
        View more
      </Link>

    </aside>
  );
}
