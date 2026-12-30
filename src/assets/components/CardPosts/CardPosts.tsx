
import { IoIosMore } from "react-icons/io";
import { SlLike } from "react-icons/sl";
import { IoShareSocialOutline } from "react-icons/io5";
import { FaRegComment } from "react-icons/fa";
import type { PostsType } from "../../../types/posts.type";
import relativeTime from "dayjs/plugin/relativeTime";
import dayjs from "dayjs";
import TopComment from "../TopComment/TopComment";
import { Link } from "react-router-dom";
import type { CommentsType } from "../../../types/Comments.type";
import CreationComments from "../CreationComments/CreationComments";
import { MdModeEdit } from "react-icons/md";
import { FaRegTrashAlt } from "react-icons/fa";

import { Button, Modal, Dropdown, Label } from "@heroui/react";
import { useContext, useRef, useState, type ChangeEvent } from "react";
import { UserContext } from "../../../context/UserContext";
import { FaPhotoFilm } from "react-icons/fa6";



import { CiBookmark } from "react-icons/ci";
import { PiDotsThreeBold } from "react-icons/pi";

import SharedUI from "../SharedUI/SharedUI";
import { useForm } from "react-hook-form";
import useLikePost from "../../../Hooks/useLikePost";
import useBookmarkPost from "../../../Hooks/useBookmarkPost";
import useDeletePost from "../../../Hooks/useDeletePost";
import useUpdatePost from "../../../Hooks/useUpdatePost";
import useSharePost from "../../../Hooks/useSharePost";
import useDeleteComment from "../../../Hooks/useDeleteComment";
import useUpdateComment from "../../../Hooks/useUpdateComment";
import useProfileData from "../../../Hooks/useProfileData";
import useLikeComments from "../../../Hooks/useLikeComments";

interface AllPostType {
  post?: PostsType;
  Comments?: CommentsType;
  TopCommentShow?: boolean;
}

export default function CardPosts({
  post,
  Comments,
  TopCommentShow
}: AllPostType) {

  const [isOpenShare, setIsOpenShare] = useState(false);
  const [isEdite, setIsEdite] = useState(false);

  const [editId, setEditId] = useState<string | null>(null);

  const { myId } = useContext(UserContext);
  dayjs.extend(relativeTime);
 


  const [isUploaded, setisUploaded] = useState<string | null>(null);

  const HandleImage = (e: ChangeEvent<HTMLInputElement>) => {
    const imag = e.target.files?.[0];

    if (!imag) return;

    const path = URL.createObjectURL(imag);
    setisUploaded(path);
  };

  const TextInput = useRef<HTMLTextAreaElement>(null);
  const TextInputShare = useRef<HTMLTextAreaElement>(null);
  const ImageInput = useRef<HTMLInputElement>(null);

  // Update Post
  const returnData = () => {
    const body = TextInput.current?.value;
    const image = ImageInput.current?.files?.[0];

    const formdata = new FormData();

    if (body) {
      formdata.append("body", body);
    }

    if (image) {
      formdata.append("image", image);
    }

    return formdata;
  };

const {mutate: UpdatePost} = useUpdatePost()

  // Delete Post
const {Deleteing} = useDeletePost()

  // Like Post
  const isLiked = post?.likes?.includes(myId);

const {LikeAndUnlike, isPending} = useLikePost()

  // Bookmark Post
const {BookmarkAndUnbookmark} = useBookmarkPost()

  // Share Post
  const returnShare = () => {
    const body = TextInputShare.current?.value;

    const formData = new FormData();

    if (body) {
      formData.append("body", body);
    }

    return formData;
  };

const { ShareIt, isPending: isSharePending } = useSharePost();

  // Delete Comment
const { DeleteCommenting } = useDeleteComment();

  // Comment Form
  const form = useForm({
    defaultValues: {
      content: "",
      image: ""
    }
  });

  const { register, handleSubmit, reset } = form;

  // Update Comment

const { updateComm } = useUpdateComment();

const HandleValues = (values:{ content:string ,image:string}) => {
  const formData = new FormData();

  const content = values.content;
  const image = values.image?.[0];

  if (!content && !image) {
    return;
  }

  if (content) {
    formData.append("content", content);
  }

  if (image) {
    formData.append("image", image);
  }

  if (!editId) return;

  updateComm(
    {
      postId: post?._id!,
      commentId: editId,
      formData: formData
    },
    {
      onSuccess: () => {
        setEditId(null);
        reset();
      }
    }
  );
};
const { data: currentUser } = useProfileData();


const {LikeAndUnlikeComment ,isPending:LikePending,variables}=useLikeComments()


  return (
    <>
      <section className="py-8 w-full sm:w-[70%] md:w-[60%] lg:w-[45%] m-auto">

        <article className="overflow-visible rounded-xl border border-slate-200 bg-white shadow-sm">

          <div className="p-4">

            <div className="flex items-center gap-3">

              <Link to={post?.user?._id === myId ?    "/profile" : `/profile/${post?.user?._id}`}  className="shrink-0">
                <img
                  src={post?.user?.photo}
                  className="h-11 w-11 rounded-full object-cover"
                  alt=""
                />
              </Link>

              <div className="min-w-0 flex-1">

                <Link
              to={post?.user?._id === myId ?    "/profile" : `/profile/${post?.user?._id}`}
                
                  className="truncate text-sm font-bold text-foreground hover:underline"
                >
                  {post?.user?.name}
                </Link>

                <div className="flex flex-wrap items-center gap-1 text-xs text-muted-foreground">

                  {post?.user?.username} ·

                  <button className="rounded px-0.5 py-0.5 text-xs font-semibold text-slate-500 transition hover:bg-slate-100 hover:text-slate-700 hover:underline">
                    {dayjs(post?.createdAt).fromNow()}
                  </button>

                  <span className="mx-1">.</span>

                  <span className="inline-flex items-center gap-1">
                    {post?.privacy}
                  </span>

                </div>
              </div>

              <div className="relative">

                <Dropdown>

                  <Button
                    className="bg-inherit p-1.5"
                    aria-label="Menu"
                    variant="secondary"
                  >
                    <div className="rounded-full cursor-pointer p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-700">
                      <IoIosMore />
                    </div>
                  </Button>

                  <Dropdown.Popover>

                    <Dropdown.Menu>

                      <Dropdown.Item
                    onClick={() => {
  if (!post?._id) return;

  BookmarkAndUnbookmark({
    id: post._id,
    bookmarked: post.bookmarked ?? false
  });
}}
                        id="Save-post"
                        textValue="Save post"
                      >
                        <CiBookmark />

                        <Label>
                          {post?.bookmarked ? "UnSave post" : "Save post"}
                        </Label>
                      </Dropdown.Item>

                      {myId === post?.user?._id && (
                        <>
                          <Dropdown.Item
                            onClick={() => setIsEdite(true)}
                            id="Edit-post"
                            textValue="Edit post"
                          >
                            <MdModeEdit />
                            <Label>Edit post</Label>
                          </Dropdown.Item>

                          <Dropdown.Item
                            onClick={() => Deleteing(post?._id)}
                            id="delete-post"
                            textValue="Delete post"
                            className="text-danger"
                          >
                            <FaRegTrashAlt />
                            <Label>Delete post</Label>
                          </Dropdown.Item>
                        </>
                      )}

                    </Dropdown.Menu>

                  </Dropdown.Popover>

                </Dropdown>

              </div>
            </div>

            {post?.bookmarked && (
              <div className="mt-3 inline-flex items-center gap-1 rounded-full bg-[#e7f3ff] px-2.5 py-1 text-[11px] font-bold text-[#1877f2]">
                <CiBookmark width="12" height="12" />
                Saved
              </div>
            )}

            {/* Edit Post Form */}
            {isEdite && (
              <div className="mt-3">

                <textarea
                  ref={TextInput}
                  defaultValue={post?.body}
                  maxLength={5000}
                  className="min-h-[110px] w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm outline-none ring-[#1877f2]/20 focus:border-[#1877f2] focus:ring-2"
                />

                <div className="mt-2 flex items-center justify-end gap-2">

                  <button
                    onClick={() => setIsEdite(false)}
                    className="rounded-full border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100"
                  >
                    Cancel
                  </button>

                  <button
                  onClick={() => {
  UpdatePost({
    id: post?._id!,
    formData: returnData()
  }, {
    onSuccess: () => {
      setIsEdite(false)
    }
  })
}}
                    className="rounded-full bg-[#1877f2] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#166fe5] disabled:opacity-60"
                  >
                    Save
                  </button>

                </div>
              </div>
            )}

          </div>

          {post?.body && !isEdite && (
            <div className="px-4 pb-3 text-sm leading-relaxed text-slate-800 whitespace-pre-wrap">
              {post.body}
            </div>
          )}

          {post?.sharedPost && post?.isShare && (
            <SharedUI post={post.sharedPost} />
          )}

          {post?.image && (
            <div className="max-h-[620px] overflow-hidden border-y border-slate-200">

              <div className="group relative block w-full cursor-zoom-in">

                <img
                  className="w-full object-cover"
                  alt={post?.body}
                  src={isUploaded || post?.image}
                />

                {isEdite && (
                  <div className="flex items-center gap-2 absolute z-10 top-2 left-2">

                    <Button variant="danger">
                      <FaRegTrashAlt />
                      Remove
                    </Button>

                    <Button variant="secondary">

                      <label
                        htmlFor={`image-${post._id}`}
                        className="flex items-center gap-1 cursor-pointer"
                      >
                        <FaPhotoFilm
                          className="lucide lucide-image text-emerald-600"
                          width={18}
                          height={18}
                        />
                        Change

                        <input
                          hidden
                          type="file"
                          accept="image/*"
                          ref={ImageInput}
                          id={`image-${post._id}`}
                          onChange={HandleImage}
                        />
                      </label>

                    </Button>

                  </div>
                )}

                <span className="pointer-events-none absolute inset-0 bg-black/0 transition group-hover:bg-black/10"></span>

              </div>
            </div>
          )}

          <div className="px-4 pb-2 pt-3 text-sm text-slate-500">

            <div className="flex flex-wrap items-center justify-between gap-2">

              <div className="flex items-center gap-2">

                <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#1877f2] text-white">
                  <SlLike width="12" height="12" />
                </span>

                <button className="font-semibold transition cursor-pointer hover:text-[#1877f2] hover:underline">
                  {post?.likesCount} likes
                </button>

              </div>

              <div className="flex flex-wrap items-center gap-2 text-xs sm:gap-3 sm:text-sm">

                <span className="inline-flex items-center gap-1">
                  <IoShareSocialOutline />
                  {post?.sharesCount} share
                </span>

                <span>{post?.commentsCount} comments</span>

                <Link
                  to={`/postdetails/${post?._id}`}
                  className="rounded-md px-2 py-1 text-xs font-bold text-[#1877f2] hover:bg-[#e7f3ff]"
                >
                  View details
                </Link>

              </div>
            </div>
          </div>

          <div className="mx-4 border-t border-slate-200"></div>

          <div className="grid grid-cols-3 gap-1 p-1">

            <button
            disabled={isPending}
      onClick={() => {
  if (!post?._id) return;
  LikeAndUnlike(post._id);
}}
              className={`cursor-pointer flex items-center justify-center gap-1.5 rounded-md p-2 text-xs font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50 sm:gap-2 sm:text-sm ${
                !isLiked
                  ? "text-slate-600 hover:bg-slate-100"
                  : "bg-[#e7f3ff] text-[#1877f2]"
              }`}
            >
              <SlLike width="18" height="18" />
              <span>Like</span>
            </button>

            <button className="cursor-pointer flex items-center justify-center gap-1.5 rounded-md p-2 text-xs font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50 sm:gap-2 sm:text-sm text-slate-600 hover:bg-slate-100">
              <FaRegComment width="18" height="18" />
              <span>Comment</span>
            </button>

            <button
              onClick={() => setIsOpenShare(true)}
              className="cursor-pointer flex items-center justify-center gap-1.5 rounded-md p-2 text-xs font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50 sm:gap-2 sm:text-sm text-slate-600 hover:bg-slate-100"
            >
              <IoShareSocialOutline width="18" height="18" />
              <span>Share</span>
            </button>

            {/* Share Modal */}
            <Modal
              isOpen={isOpenShare}
              onOpenChange={() => setIsOpenShare(false)}
            >

              <Modal.Backdrop>
                <Modal.Container>

                  <Modal.Dialog className="w-full sm:max-w-[550px]">

                    <Modal.CloseTrigger />

                    <Modal.Header className="border-b border-slate-200">
                      <Modal.Heading className="pb-2">
                        Share post
                      </Modal.Heading>
                    </Modal.Header>

                    <Modal.Body>

                      <div className="space-y-3 p-4">

                        <textarea
                          ref={TextInputShare}
                          placeholder="Say something about this..."
                          maxLength={500}
                          className="w-full resize-none rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-800 outline-none transition focus:border-[#1877f2] focus:ring-2 focus:ring-[#1877f2]/20"
                        />

                        <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">

                          <div className="flex items-center gap-2">

                            <img
                              src={post?.user?.photo}
                              className="h-8 w-8 rounded-full object-cover"
                              alt={post?.user?.name}
                            />

                            <div className="min-w-0">

                              <p className="truncate text-sm font-bold text-slate-900">
                                {post?.user?.name}
                              </p>

                              <p className="truncate text-xs font-semibold text-slate-500">
                                {post?.user?.username}
                              </p>

                            </div>
                          </div>

                          {post?.body && (
                            <p className="mt-2 whitespace-pre-wrap text-sm text-slate-800">
                              {post?.body}
                            </p>
                          )}

                          {post?.image && (
                            <img
                              src={post?.image}
                              className="mt-2 max-h-[220px] w-full rounded-lg object-cover"
                              alt={post?.body}
                            />
                          )}

                        </div>
                      </div>

                    </Modal.Body>

                    <Modal.Footer>
                    <Button
  onClick={() => {
    ShareIt(
      {
        id: post?._id!,
        formData: returnShare()
      },
      {
        onSuccess: () => {
          if (TextInputShare.current) {
            TextInputShare.current.value = "";
          }

          setIsOpenShare(false);
        }
      }
    );
  }}
  isDisabled={isSharePending}
  className="w-full"
>
  Continue
</Button>
                    </Modal.Footer>

                  </Modal.Dialog>

                </Modal.Container>
              </Modal.Backdrop>

            </Modal>

          </div>

          {TopCommentShow && post?.topComment && (
            <TopComment CommentInfo={post?.topComment} />
          )}

          {/* Comments */}
          {Comments?.map((Comment) =>{

  const isThisCommentPending =
    LikePending && variables?.id === Comment._id;

return    ( 

            <div key={Comment?._id} className="p-2">

              <div className="relative flex items-start gap-2">

                <img
                  src={Comment?.commentCreator?.photo}
                  className="mt-0.5 h-8 w-8 rounded-full object-cover"
                  alt=""
                />

                <div className="min-w-0 flex-1">

                  <div className="relative inline-block max-w-full rounded-2xl bg-[#f0f2f5] px-3 py-2">

                    <div className="flex items-start justify-between gap-2">

                      <div>

                        <p className="text-xs font-bold text-slate-900">
                          {Comment?.commentCreator?.name}
                        </p>

                        <p className="text-xs text-slate-500">
                          {Comment?.commentCreator?.username}.
                          {dayjs(Comment?.createdAt).fromNow()}
                        </p>

                      </div>
                    </div>

              
                    {editId !== Comment?._id && Comment?.content && (
                      <p className="mt-1 whitespace-pre-wrap text-sm text-slate-800">
                        {Comment?.content}
                      </p>
                    )}

                    {editId === Comment?._id && (

                      <form
                        className="mt-2 flex items-center gap-2"
                        onSubmit={handleSubmit(HandleValues)}
                      >

                        <input
                          {...register("content")}
                          className="w-full rounded-full border border-slate-300 bg-white px-3 py-1.5 text-sm"
                        />

                        <button
                          className="rounded-full bg-[#1877f2] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#166fe5] disabled:opacity-60"
                          type="submit"
                        >
                          Save
                        </button>

                        <button
                          className="rounded-full border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100"
                          type="button"
                          onClick={() => {
                            setEditId(null);
                            reset();
                          }}
                        >
                          Cancel
                        </button>

                      </form>
                    )}

                  </div>

                  <div className="mt-1.5 flex items-center justify-between px-1">

                    <div className="flex items-center gap-4">

                      <span className="text-xs font-semibold text-slate-400">
                        {dayjs(Comment?.createdAt).fromNow()}
                      </span>

                    
<button
disabled={isThisCommentPending}
  onClick={() =>
    LikeAndUnlikeComment({
      postId: post?._id!,
      id: Comment?._id!
    })
  }
  className={`text-xs font-semibold hover:underline disabled:opacity-60 p-1 cursor-pointer rounded-2xl ${
    Comment?.likes?.includes(myId)
      ? " text-[#1877f2]"
      : "text-slate-600 hover:bg-slate-100"
  }`}
>
  {isThisCommentPending
    ? "Liking..."
    : `Like (${Comment?.likes?.length ?? 0})`
  }
</button>

                      <button className="text-xs font-semibold transition hover:underline disabled:opacity-60 text-slate-500 hover:text-[#1877f2]">
                        Reply
                      </button>

                    </div>

                    {/* Comment Dropdown */}
                    {(String(myId) === String(post?.user?._id) ||
                      String(myId) === String(Comment?.commentCreator?._id)) && (

                      <Dropdown>

                        <Button
                          aria-label="Menu"
                          className="rounded-full p-1 text-slate-500 bg-inherit transition hover:bg-slate-100 hover:text-slate-700"
                        >
                          <PiDotsThreeBold />
                        </Button>

                        <Dropdown.Popover>

                          <Dropdown.Menu>

                            {String(myId) === String(Comment?.commentCreator?._id) && (
                              <Dropdown.Item
                                onClick={() => {
                                  setEditId(Comment._id);
                                  reset({
                                    content: Comment.content || "",
                                    image: ""
                                  });
                                }}
                                id="Edit-Comm"
                                textValue="Edit Comm"
                              >
                                <Label>Edit</Label>
                              </Dropdown.Item>
                            )}

                            <Dropdown.Item
                            onClick={() => DeleteCommenting({
  postId: post?._id!,
  commentId: Comment?._id
})}
                              id="Delete-Comm"
                              textValue="Delete Comm"
                              variant="danger"
                            >
                              <Label className="text-danger">
                                Delete
                              </Label>
                            </Dropdown.Item>

                          </Dropdown.Menu>

                        </Dropdown.Popover>

                      </Dropdown>
                    )}

                  </div>
                </div>
              </div>
            </div>
          )
          })}

{post?._id && (
  <CreationComments
    postImage={currentUser?.photo ?? ""}
    postId={post._id}
  />
)}

        </article>
      </section>
    </>
  );
}
