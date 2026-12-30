
import type { TopComment } from "../../../types/posts.type";

export default function TopComment({CommentInfo} :{CommentInfo : TopComment} ) {
  return (
     <div className="mx-4 mb-4 rounded-2xl border border-slate-200 bg-slate-50 p-3">
    <p className="mb-2 text-[11px] font-bold uppercase tracking-wide text-slate-500">
      Top Comment
    </p>
    <div className="flex items-start gap-2">
      <img src={CommentInfo?.commentCreator?.photo} className="h-8 w-8 rounded-full object-cover" alt="" />
      <div className="min-w-0 flex-1 rounded-2xl bg-white px-3 py-2">
        <p className="truncate text-xs font-bold text-slate-900">{CommentInfo?.commentCreator?.name}</p>
  {CommentInfo.content&&        <p className="mt-0.5 whitespace-pre-wrap text-sm text-slate-700">{CommentInfo?.content}</p>}
  {CommentInfo.image&&      <img src={CommentInfo?.image} className="mt-2 max-h-44 w-full rounded-lg object-cover" alt={CommentInfo?.content} />}

      </div>
    </div>
    <button className="mt-2  text-xs font-bold text-[#1877f2] hover:underline">
      View all comments
    </button>
  </div>
  )
}
