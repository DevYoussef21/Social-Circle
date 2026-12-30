
import React from 'react'
import {
  FaRegHeart,
  FaRegComment,
  FaShare,
  FaBell,
} from 'react-icons/fa'

import { IoMdCheckmark } from 'react-icons/io'
import { IoCheckmarkDoneSharp } from 'react-icons/io5'

import axiosInstance from '../../../Axios/AxiosInstancets.ts'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import type { NotificationsType } from '../../../types/Notifications.type'

import dayjs from 'dayjs'
import relativeTime from 'dayjs/plugin/relativeTime'

dayjs.extend(relativeTime)

export default function Notifications() {

  // Get Unread Count
  const GetUnreadCount = () => {
    return axiosInstance.get('/notifications/unread-count')
  }

  const { data: UnreadCount } = useQuery({
    queryKey: ["UnreadCount"],
    queryFn: GetUnreadCount,
    select: (data) => data.data.data.unreadCount
  })


  // Get All Notifications
  const AllNotifications = () => {
    return axiosInstance.get('/notifications?unread=false&page=1&limit=10')
  }

  const { data, isLoading, isError } = useQuery({
    queryKey: ["Save"],
    queryFn: AllNotifications,
    select: (data) => data.data.data.notifications
  })


  // Notification Configuration
  const notificationConfig: Record<string, {
    icon: React.ElementType,
    message: string,
    color: string
  }> = {

    like_post: {
      icon: FaRegHeart,
      message: "liked your post",
      color: "text-red-500"
    },

    share_post: {
      icon: FaShare,
      message: "shared your post",
      color: "text-blue-500"
    },

    comment_post: {
      icon: FaRegComment,
      message: "commented on your post",
      color: "text-green-500"
    },

  }


  // Get Notification Content
  const getNotificationContent = (notification: NotificationsType) => {

    if (notification.entityType === "comment") {
      return notification.entity?.content
    }

    if (notification.entityType === "post") {
      return notification.entity?.content
    }

    return ""
  }
const queryClient = useQueryClient()

const MarkAsRead = (notificationId: string) => {
  return axiosInstance.patch(`/notifications/${notificationId}/read`)
}

const { mutate: markAsRead, isPending } = useMutation({
  mutationFn: MarkAsRead,

  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ["Save"] })
    queryClient.invalidateQueries({ queryKey: ["UnreadCount"] })
  }
})
const MarkAllAsRead = () => {
  return axiosInstance.patch('/notifications/read-all')
}
const { mutate: markAllAsRead, isPending: isMarkingAll } = useMutation({
  mutationFn: MarkAllAsRead,

  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ["Save"] })
    queryClient.invalidateQueries({ queryKey: ["UnreadCount"] })
  }
})

  if (isLoading) {
    return <div className="p-5 text-center">Loading notifications...</div>
  }

  if (isError) {
    return <div className="p-5 text-center text-red-500">Something went wrong</div>
  }


  return (
    <>
    <title>      Notifications | Circle Posts </title>

      <div className='mx-auto max-w-7xl px-3 py-3.5'>

        <section className='rounded-xl border border-slate-200 bg-white shadow-sm sm:rounded-2xl'>

          <div className='border-b border-slate-200 p-4 sm:p-5'>

            <div className='flex flex-wrap items-start justify-between gap-3'>

              <div>
                <h2 className='text-xl font-black text-slate-900 sm:text-2xl'>
                  Notifications
                </h2>

                <p className='mt-1 text-sm text-slate-500'>
                  Realtime updates for likes, comments, shares, and follows.
                </p>
              </div>

            <button
  onClick={() => markAllAsRead()}
  disabled={isMarkingAll || !UnreadCount}
  className='inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-bold text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto'
>
  <IoCheckmarkDoneSharp size={15} />

  {isMarkingAll ? 'Marking...' : 'Mark all as read'}
</button>

            </div>


            <div className='mt-4 grid grid-cols-2 gap-2 sm:flex sm:items-center'>

              <button className='rounded-full px-4 py-1.5 text-sm font-bold transition bg-[#1877f2] text-white'>

                All

              </button>

              <button className='inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-bold transition bg-slate-100 text-slate-700 hover:bg-slate-200'>

                Unread

                <span className='rounded-full px-2 py-0.5 text-xs bg-white text-[#1877f2]'>

                  {UnreadCount}

                </span>

              </button>

            </div>

          </div>


          <div className='space-y-2 p-3 sm:p-4'>

            {data?.map((currentNotifications: NotificationsType) => {

              const config = notificationConfig[currentNotifications.type] || {
                icon: FaBell,
                message: "sent you a notification",
                color: "text-slate-500"
              }

              const Icon = config.icon

              const content = getNotificationContent(currentNotifications)

              return (

                <article
                  key={currentNotifications._id}
                  className={`group relative flex gap-3 rounded-xl border p-3 transition sm:rounded-2xl sm:p-4 ${
                    !currentNotifications.isRead
                      ? 'border-[#dbeafe] bg-[#edf4ff]'
                      : 'border-slate-200 bg-white'
                  }`}
                >

                  <div className='relative shrink-0'>

                    <button className='block cursor-pointer'>

                      <img
                        src={currentNotifications?.actor?.photo}
                        className='h-11 w-11 rounded-full object-cover'
                        alt={currentNotifications?.actor?.name}
                      />

                    </button>

                    <span className={`absolute -bottom-1 -right-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-white ring-2 ring-white ${config.color}`}>

                      <Icon size={13} />

                    </span>

                  </div>


                  <div className='min-w-0 flex-1'>

                    <div className='flex flex-wrap items-start justify-between gap-1.5 sm:gap-2'>

                      <p className='text-sm leading-6 text-slate-800'>

                        <button className='pr-1 font-extrabold hover:text-[#1877f2] hover:underline'>

                          {currentNotifications?.actor?.name}

                        </button>

                        {config.message}

                      </p>

                      <span className='text-xs font-semibold text-slate-500'>

                        {dayjs(currentNotifications?.createdAt).fromNow()}

                      </span>

                    </div>


                    {content && (

                      <p className='mt-0.5 line-clamp-2 text-sm text-slate-600'>

                        {content}

                      </p>

                    )}


                    <div className='mt-2 flex items-center gap-2'>

                      {!currentNotifications.isRead && (

                  <button
  onClick={() => markAsRead(currentNotifications._id)}
  disabled={isPending || currentNotifications.isRead}
  className='inline-flex items-center gap-1.5 rounded-md bg-white px-2.5 py-1 text-xs font-bold text-[#1877f2] ring-1 ring-[#dbeafe] transition hover:bg-[#e7f3ff] disabled:opacity-50'
>
  <IoMdCheckmark size={13} />
  Mark as read
</button>

                      )}

                    </div>

                  </div>

                </article>

              )

            })}

          </div>

        </section>

      </div>

    </>
  )
}
