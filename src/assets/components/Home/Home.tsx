import LoadingSpinner from '../loadingSpinner/LoadingSpinner';



import type { PostsType } from "../../../types/posts.type";
import CardPosts from "../CardPosts/CardPosts";
import { toast } from 'react-toastify';

import PostCreation from '../PostCreation/PostCreation';
import SuggestedFriends from '../SuggestedFriends/SuggestedFriends';
import AsideNav from '../AsideNav/AsideNav';
import useAllPosts from '../../../Hooks/useAllPosts';

export default function Home() {

const {data, isLoading, isError, error} = useAllPosts()
if(isLoading){
  return <LoadingSpinner />
}
if(isError){
  return  toast.error(error?.message, {
position: "top-left",
autoClose: 5000,
hideProgressBar: false,
closeOnClick: false,
pauseOnHover: true,
draggable: true,
});

}
  return <>

<title>Home Feed | Circle Posts </title>
  <AsideNav />
    <SuggestedFriends />
  <PostCreation />
{data?.map((post:PostsType) => <CardPosts TopCommentShow={true} key={post._id}  post={post} />)}

  
  
  </>;
}
