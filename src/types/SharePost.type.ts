export interface SharePostType {
  _id: string
  id: string
  body: string
  privacy: string
  user: User
  sharedPost: SharePostType | null
  likes: any[]
  createdAt: string
  commentsCount: number
  topComment: any
  sharesCount: number
  likesCount: number
  isShare: boolean
  image: string
}

export interface User {
  _id: string
  name: string
  username: string
  photo: string
  followersCount: number
  followingCount: number
  bookmarksCount: number
  id: string
}