
import { Link, useParams } from "react-router-dom";
import LoadingSpinner from "../loadingSpinner/LoadingSpinner";
import useUserPosts from "../../../Hooks/useUserPosts";
import useUserProfile from "../../../Hooks/useUserProfile";
import CardPosts from "../CardPosts/CardPosts";
import { FiArrowLeft, FiUserPlus } from "react-icons/fi";
import useFollowUser from "../../../Hooks/useFollowUser";

export default function UserProfile() {
  const { id } = useParams();


  const {
    Posts,
    isLoading,
    isError,
    
  } = useUserPosts(id);
const { Follow, isPending } = useFollowUser();
  const {
    userData,
    isFollowing,
    isLoading: profileLoading,
    isError: profileError,
  } = useUserProfile(id);

  if (isLoading || profileLoading) {
    return <LoadingSpinner />;
  }

  if (isError || profileError) {
    return <p>Something went wrong.</p>;
  }

  return (
    <>
    <title>Profile | Circle Posts</title>
      <main className="mx-auto max-w-7xl px-4 py-4">
        <Link to={"/"}
          
          
          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-bold text-slate-700 transition hover:bg-slate-50 mb-2"
        >
          <FiArrowLeft />
          Back
        </Link>

        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="h-48 bg-linear-to-r from-slate-900 via-[#1e3a5f] to-[#5b8ab3]" />

          <div className="relative -mt-14 px-3 pb-6 sm:px-5">
            <div className="absolute inset-x-3 top-0 h-14 rounded-t-2xl bg-white/95 sm:inset-x-5" />

            <div className="relative flex flex-wrap items-end justify-between gap-4 px-3 pt-4 sm:px-4">
              <div className="flex min-w-0 items-center gap-3">
                <img
                  src={userData?.photo}
                  alt={userData?.name || "User"}
                  className="h-24 w-24 shrink-0 rounded-full border-4 border-white bg-slate-200 object-cover shadow"
                />

                <div className="min-w-0 pt-6">
                  <h1 className="truncate text-2xl font-extrabold text-slate-900">
                    {userData?.name}
                  </h1>

                  <p className="truncate text-slate-500">
                    @{userData?.username}
                  </p>
                </div>
              </div>

  <button
  type="button"
  disabled={isPending}
  onClick={() => Follow(id!)}
  className={`mb-2 flex cursor-pointer items-center gap-2 rounded-lg px-4 py-2 text-sm font-bold transition-colors disabled:opacity-50 ${
    isFollowing
      ? "inline-flex w-full justify-center gap-2 font-extrabold transition sm:w-auto border border-slate-300 bg-white text-slate-700 hover:bg-slate-100"
      : "bg-blue-600 text-white hover:bg-blue-700"
  }`}
>
  <FiUserPlus />

  {isPending
    ? "Loading..."
    : isFollowing
      ? "Following"
      : "Follow"}
</button>
            </div>
          </div>
        </section>
      </main>

  <div>
  {(Posts?.length ?? 0) > 0 ? (
    Posts!.map((post) => (
      <CardPosts key={post._id} post={post} />
    ))
  ) : (
    <p>No posts yet.</p>
  )}
</div>
    </>
  );
}
