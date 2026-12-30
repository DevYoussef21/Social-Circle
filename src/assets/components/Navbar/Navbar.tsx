import { useContext } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { UserContext } from '../../../context/UserContext'
import useProfileData from '../../../Hooks/useProfileData'
import useUnreadCount from '../../../Hooks/useUnreadCount'
import logo from "../../circle-logo.svg"
const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-bold transition-colors sm:px-4 ${
    isActive
      ? 'bg-white text-blue-600 shadow-sm'
      : 'text-slate-600 hover:bg-white hover:text-slate-900'
  }`

const iconProps = {
  viewBox: '0 0 24 24',
  className: 'h-5 w-5',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
}



export default function Navbar() {
  const { UnreadCount } = useUnreadCount();

  const {UserToken,setUserToken}=useContext(UserContext)
  const navigate=useNavigate()
  const { data: currentUser } = useProfileData();
  const HandleLogout= ()=>{
    navigate('/')
    localStorage.removeItem("userToken")

setUserToken(null)
  }

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3" aria-label="Social Circle home">
          <span className="grid h-9 w-9  rounded-xl ">
          <img src={logo} alt="" />
          </span>
          <span className="hidden text-xl font-extrabold text-slate-900 md:block">Social Circle</span>
        </Link>

        {UserToken != null && (
          <div className="flex items-center gap-1 rounded-2xl border border-slate-200 bg-slate-50 p-1">
            <NavLink to="/home" end className={navLinkClass} aria-label="Feed">
              <svg {...iconProps}>
                <path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" />
              </svg>
              <span className="hidden sm:inline">Feed</span>
            </NavLink>
            <NavLink to="/profile" className={navLinkClass} aria-label="Profile">
              <svg {...iconProps}>
                <circle cx="12" cy="8" r="4" />
                <path d="M4 21a8 8 0 0 1 16 0" />
              </svg>
              <span className="hidden sm:inline">Profile</span>
            </NavLink>
            <NavLink to="/notifications" className={navLinkClass} aria-label="Notifications">
              <span className="relative">
                <svg {...iconProps}>
                  <path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.6L3 21l1.9-5.6A8.5 8.5 0 1 1 21 11.5z" />
                </svg>
          {UnreadCount > 0 && (
  <span className="absolute -right-2 -top-2 grid h-4 min-w-4 place-items-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white">
    {UnreadCount}
  </span>
)}
              </span>
              <span className="hidden sm:inline">Notifications</span>
            </NavLink>
          </div>
        )}

        <div className="flex items-center gap-2">
          {UserToken == null  ?  <><NavLink to="/" className={navLinkClass}>Login</NavLink>
          <NavLink
            to="/register"
            className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-blue-700"
          >
            Register
          </NavLink></> :
             <div className="dropdown dropdown-end">
            <button
              type="button"
              tabIndex={0}
              className="flex cursor-pointer items-center gap-2 rounded-full border border-slate-200 bg-slate-50 py-1.5 pl-2 pr-3 transition-colors hover:bg-slate-100"
              aria-label="Open user menu"
            >
              <img src={currentUser?.photo} className='h-8 w-8 rounded-full object-cover' alt={currentUser?.name} />
              <span className='hidden max-w-[140px] truncate text-sm font-semibold text-slate-800 md:block'>
            {currentUser?.name}
              </span>
              <svg {...iconProps} className="h-4 w-4 text-slate-500">
                <path d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <ul
              tabIndex={-1}
              className="menu dropdown-content z-[60] mt-3 w-52 rounded-2xl border border-slate-200 bg-white p-2 shadow-lg"
            >
              <li><Link to="/profile" className="rounded-xl text-slate-700 hover:bg-blue-50 hover:text-blue-600">Profile</Link></li>
              <li><Link to="/settings" className="rounded-xl text-slate-700 hover:bg-blue-50 hover:text-blue-600">Settings</Link></li>
              <li><span onClick={()=> HandleLogout()} className="cursor-pointer rounded-xl text-slate-700 hover:bg-red-50 hover:text-red-600">Logout</span></li>
            </ul>
          </div> }
        </div>
      </nav>
    </header>
  )
}

// const links = [
//   { to: "/", label: "Home" },
//   { to: "/features", label: "Features" },
//   { to: "/about", label: "About" },
//   { to: "/help", label: "Help" },
// ];

// const linkCls = ({ isActive }) =>
//   `rounded-full px-4 py-2 text-sm font-medium transition-colors ${
//     isActive ? "bg-primary/10 font-semibold text-primary" : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
//   }`;

// export default function Navbar() {
//   return (
//     <header className="sticky top-0 z-50 px-4 pt-4 sm:px-8">
//       <nav className="navbar mx-auto min-h-14 max-w-6xl rounded-full border border-slate-200/80 bg-white/80 px-3 shadow-[0_12px_40px_-24px_rgba(47,39,130,0.35)] backdrop-blur sm:px-5">
//         {/* Logo */}
//         <div className="navbar-start">
//           <Link to="/" className="flex items-center gap-2.5 text-lg font-bold tracking-tight text-slate-900">
//             <svg width="30" height="30" viewBox="0 0 32 32" aria-hidden="true">
//               <rect width="32" height="32" rx="9" className="fill-primary" />
//               <circle cx="16" cy="16" r="8" fill="none" stroke="#fff" strokeWidth="3" />
//               <circle cx="22" cy="10" r="2.8" fill="#fff" />
//             </svg>
//             Circl
//           </Link>
//         </div>

//         {/* Links (desktop) */}
//         <div className="navbar-center hidden lg:flex">
//           <ul className="flex items-center gap-1">
//             {links.map((l) => (
//               <li key={l.to}>
//                 <NavLink to={l.to} end={l.to === "/"} className={linkCls}>
//                   {l.label}
//                 </NavLink>
//               </li>
//             ))}
//           </ul>
//         </div>

//         {/* Actions */}
//         <div className="navbar-end gap-2">
//           <Link to="/login" className="btn btn-ghost btn-sm hidden rounded-xl font-medium text-slate-700 sm:inline-flex">
//             Log in
//           </Link>
//           <Link to="/register" className="btn btn-primary btn-sm rounded-xl font-semibold shadow-md shadow-primary/20">
//             Sign up
//           </Link>

//           {/* Menu (mobile) */}
//           <div className="dropdown dropdown-end lg:hidden">
//             <div tabIndex={0} role="button" aria-label="Open menu" className="btn btn-ghost btn-sm btn-square rounded-xl">
//               <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
//                 <path d="M4 7h16M4 12h16M4 17h16" />
//               </svg>
//             </div>
//             <ul
//               tabIndex={0}
//               className="dropdown-content z-10 mt-3 grid w-56 gap-1 rounded-2xl border border-slate-200/80 bg-white p-2 shadow-xl"
//             >
//               {links.map((l) => (
//                 <li key={l.to}>
//                   <NavLink to={l.to} end={l.to === "/"} className={(s) => `block ${linkCls(s)}`}>
//                     {l.label}
//                   </NavLink>
//                 </li>
//               ))}
//               <li className="border-t border-slate-100 pt-1 sm:hidden">
//                 <Link to="/login" className="block rounded-full px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100">
//                   Log in
//                 </Link>
//               </li>
//             </ul>
//           </div>
//         </div>
//       </nav>
//     </header>
//   );
// }