export interface PostsType {
  _id: string
  id: string
  body: string
  image: string
  privacy: string
  user: User
  sharedPost: SharedPostType | null
  likes: any[]
  createdAt: string
  commentsCount: number
  topComment: TopComment | null
  sharesCount: number
  likesCount: number
  isShare: boolean
  bookmarked: boolean
}

export interface SharedPostType {
  topComment?: TopComment | null
  _id: string
  id?: string
  body: string
  image: string
  privacy: string
  user: User
  sharedPost?: SharedPostType | null
  likes?: any[]
  createdAt: string
  commentsCount: number
  sharesCount?: number
  likesCount?: number
  isShare: boolean
}

export interface User {
  _id: string
  name: string
  username: string
  photo: string
}

export interface TopComment {
  _id: string
  content: string
  image: string
  commentCreator: CommentCreator
  post: string
  parentComment: any
  likes: any[]
  createdAt: string
}

export interface CommentCreator {
  _id: string
  name: string
  username: string
  photo: string
}