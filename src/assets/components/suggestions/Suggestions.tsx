
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useInfiniteQuery } from '@tanstack/react-query'

import {
  FiArrowLeft,
  FiSearch,
  FiUserPlus,
  FiUsers
} from 'react-icons/fi'

import axiosInstance from '../../../Axios/AxiosInstancets.ts'
import useFollowUser from '../../../Hooks/useFollowUser'



interface SuggestionType {
  _id: string
  name: string
  username: string
  photo: string
  mutualFollowersCount: number
  followersCount: number
}


const getSuggestions = async ({ pageParam }: { pageParam: number }) => {

  const { data } = await axiosInstance.get(
    `/users/suggestions?limit=20&page=${pageParam}`
  )

  return data
}

export default function Suggestions() {
  const { Follow, isPending } = useFollowUser();
  const [search, setSearch] = useState('')


  const {
    data,
    isLoading,
    isError,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage
  } = useInfiniteQuery({
    queryKey: ['SuggestionsAll'],
    queryFn: getSuggestions,
    initialPageParam: 1,

    getNextPageParam: (lastPage) =>
      lastPage.meta.pagination.nextPage ?? undefined,

    select: (data) =>
      data.pages.flatMap(page => page.data.suggestions)
  })


  const filteredUsers = data?.filter((user: SuggestionType) =>
    `${user.name} ${user.username}`
      .toLowerCase()
      .includes(search.trim().toLowerCase())
  )

  return (
<>
     <title>      Suggestions | Circle Posts </title>
    <main className="mx-auto max-w-4xl px-4 py-4">

  
      <Link
        to="/home"
        className="mb-4 inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-slate-700 hover:bg-slate-50"
      >
        <FiArrowLeft />
        Back to feed
      </Link>

      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">

    
        <div className="mb-4 flex items-center justify-between">

          <h1 className="flex items-center gap-2 text-xl font-extrabold text-slate-900">
            <FiUsers className="h-5 w-5 text-blue-600" />
            All Suggested Friends
          </h1>

          <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-bold text-slate-600">
            {filteredUsers?.length ?? 0}
          </span>

        </div>

        <label className="mb-4 flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 focus-within:border-blue-500">

          <FiSearch className="h-4 w-4 text-slate-400" />

          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name or username..."
            className="w-full bg-transparent text-sm text-slate-800 outline-none"
          />

        </label>

        {/* Users */}
        <div className="grid gap-3 md:grid-cols-2">

          {isLoading && (
            <p className="col-span-full py-10 text-center text-slate-500">
              Loading suggestions...
            </p>
          )}

          {isError && (
            <p className="col-span-full py-10 text-center text-red-500">
              Failed to load suggestions.
            </p>
          )}

          {filteredUsers?.map((user: SuggestionType) => (

            <div
              key={user._id}
              className="rounded-xl border border-slate-200 p-4 transition hover:border-blue-200 hover:shadow-sm"
            >

              <div className="flex items-center gap-3">

                <img
                  src={user.photo}
                  alt={user.name}
                  className="h-12 w-12 shrink-0 rounded-full bg-slate-200 object-cover"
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
                <span className="ml-2 inline-block rounded-full bg-blue-50 px-2.5 py-1 text-xs text-blue-600">
                  {user.mutualFollowersCount} mutual
                </span>
              )}

            </div>

          ))}

          {/* Empty */}
          {!isLoading && !isError && filteredUsers?.length === 0 && (
            <p className="col-span-full py-10 text-center text-sm text-slate-500">
              No users found.
            </p>
          )}

        </div>

        {/* Load More */}
        {!isLoading && !isError && hasNextPage && (
          <button
            onClick={() => fetchNextPage()}
            disabled={isFetchingNextPage}
            className="mt-4 inline-flex w-full items-center justify-center rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-bold text-slate-700 transition hover:bg-slate-100 disabled:opacity-60"
          >
            {isFetchingNextPage ? 'Loading...' : 'Load more users'}
          </button>
        )}

        {!isLoading && !isError && !hasNextPage && (
          <p className="mt-4 text-center text-sm text-slate-500">
            No more users.
          </p>
        )}

      </section>

    </main></>
  )
}
