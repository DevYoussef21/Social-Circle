import type { ReactNode } from "react"
import { Navigate } from "react-router-dom"
export default function AuthCircle({children} : {children : ReactNode}) {
  if(localStorage.getItem("userToken")){
     return <Navigate to="/home"  />
  }else{
  return children
  } 
}
