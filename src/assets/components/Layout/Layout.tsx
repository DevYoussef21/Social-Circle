import Navbar from '../Navbar/Navbar'
import { Outlet } from 'react-router-dom'

export default function Layout() {
  return (
    <>
    <Navbar />
    <main className='bg-[#F0F2F5] min-h-screen' >
      
      <Outlet />
    </main>
      
    </>
  )
}
