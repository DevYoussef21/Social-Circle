
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import Layout from './assets/components/Layout/Layout'
import Home from './assets/components/Home/Home'
import Login from './assets/components/Login/Login'
import Register from './assets/components/Register/Register'
import NotFound from './assets/components/NotFound/NotFound'
import { ToastContainer } from 'react-toastify';
import { UserContextProvider } from './context/UserContext'
import ProductCircle from './assets/components/ProductCircle/ProductCircle'
import Profile from './assets/components/Profile/Profile'
import AuthCircle from './assets/components/AuthCircle/AuthCircle'
import { QueryClient,QueryClientProvider} from "@tanstack/react-query" 
import PostDetails from './assets/components/PostDetails/PostDetails'
import Settings from './assets/components/Settings/Settings'
import Notifications from './assets/components/Notifications/Notifications'
import Suggestions from './assets/components/suggestions/Suggestions'
import MyPosts from './assets/components/MyPosts/MyPosts'
import Saved from './assets/components/Saved/Saved'
import UserProfile from './assets/components/UserProfile/UserProfile'
function App() {


const query=new QueryClient()
  const router=createBrowserRouter([
    {path:"/" , element: <Layout /> , children:[

      {path:"home" , element: <ProductCircle><Home /></ProductCircle>} ,  
          {path:"postdetails/:id" , element: <ProductCircle> <PostDetails /> </ProductCircle>} ,
        {path:"profile" , element: <ProductCircle> <Profile /> </ProductCircle>} ,
        {
  path: "profile/:id",
  element: (
    <ProductCircle>
      <UserProfile />
    </ProductCircle>
  )
} ,
        {path:"notifications" , element: <ProductCircle> <Notifications /> </ProductCircle>} ,
                  {path:"suggestions" , element: <ProductCircle> <Suggestions /> </ProductCircle>} ,
          {path:"settings" , element: <ProductCircle> <Settings /> </ProductCircle>} ,
          {path:"my-posts" , element: <ProductCircle><MyPosts /></ProductCircle>} ,
          {path:"saved" , element: <ProductCircle><Saved /></ProductCircle>} ,
      {index:true , element: <AuthCircle><Login /></AuthCircle>},
      {path:"register", element: <AuthCircle> <Register /></AuthCircle>},
      {path:"*" , element: <NotFound />}
    ]}
  ])


  return (
    <>
<QueryClientProvider client={query}>
      <UserContextProvider>
      <RouterProvider router={router}></RouterProvider>
    <ToastContainer />

    </UserContextProvider>
</QueryClientProvider>
    </>
  )
}

export default App
