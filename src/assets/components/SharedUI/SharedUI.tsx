import type { SharedPostType } from "../../../types/posts.type";

import { GoArrowUpRight } from "react-icons/go";

export default function SharedUI({post  }:{post:SharedPostType}) {

  return (
    <>
    <div className="mx-4 my-3 overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
      <div className="p-3">
        <div className="mb-2 flex items-center gap-2">
          <img src={post?.user?.photo} className="h-9 w-9 rounded-full object-cover"  alt="" />
          <div className="min-w-0">
            <p className="truncate text-sm font-bold text-slate-900">
              {post?.user?.name}
            </p>
            <p className="truncate text-xs text-slate-500" >
                {post?.user?.username}
            </p>
        

          </div>

              <button className="ml-auto inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-bold text-[#1877f2] hover:bg-[#e7f3ff]">
              Original Post
              <GoArrowUpRight />

            </button>
        

        </div>
          <p className="whitespace-pre-wrap text-sm leading-relaxed text-slate-800">
            {post?.body}
          </p>
      </div>
    {post?.image&&  <div className="border-t border-slate-200">
        <button className="group relative block w-full cursor-zoom-in">
          <img src={post?.image} className="max-h-[560px] w-full object-cover" alt="" />
          <span className="pointer-events-none absolute inset-0 bg-black/0 transition group-hover:bg-black/10"></span>
        </button>
      </div>}
    </div>
      
    </>
  )
}
