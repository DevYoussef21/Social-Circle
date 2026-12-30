import { MdOutlineFeed } from "react-icons/md";
import { WiStars } from "react-icons/wi";

import { CiBookmark } from "react-icons/ci";
import { NavLink } from "react-router-dom";

const NavName=[
  {name:"Feed" , icon: <MdOutlineFeed /> , path: '/home'},
  {name:"My Posts" , icon: <WiStars /> , path: '/my-posts'},
{name:"Saved", icon: <CiBookmark />, path: '/saved'}
]

export default function AsideNav() {
  return (
    <aside className="fixed left-50 top-20 z-40 hidden w-[260px] rounded-2xl border border-slate-200 bg-white p-3 shadow-sm 2xl:block">
{NavName.map((nav)=> 
  <NavLink
    key={nav.path}
    to={nav.path}
    className={({isActive}) =>
      `flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm font-bold transition my-2 ${
        isActive
        ? 'bg-blue-50 text-blue-600'
        : 'text-slate-700 hover:bg-slate-100'
      }`
    }
  >
    <span className="text-2xl">{nav.icon}</span>
    {nav.name}
  </NavLink>
)}
    </aside>
  )
}