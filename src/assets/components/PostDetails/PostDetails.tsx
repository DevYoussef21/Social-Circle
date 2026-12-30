
import { useParams } from "react-router-dom"
import CardPosts from "../CardPosts/CardPosts"
import LoadingSpinner from "../loadingSpinner/LoadingSpinner"
import { toast } from 'react-toastify';
import useSinglePost from "../../../Hooks/useSinglePost"
import usePostComments from "../../../Hooks/usePostComments"
export default function PostDetails() {
const {id}=useParams()
const { data, isError, isLoading, error } = useSinglePost(id)
const { comments } = usePostComments(id)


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

  return  <CardPosts TopCommentShow={false} Comments={comments}  post={data} />
    

}
