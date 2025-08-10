import React, {useState} from "react";
import './Comment.css'
import handleThumbs from "../../helper/handleThumbs";
import { useNavigate } from 'react-router-dom';
import EditPostModal from '../ModalEdit/modalEdit';
const apiUrl = import.meta.env.VITE_API_URL;


interface PostToEdit {
  id: string;
  content: string;
  type: string;
}

const Comment: React.FC<CommentInterface>= ({id, body, date, userEmail, votes, isOwner, userImage}) =>{
    const [thumbsCount] = useState(votes);
    const [postId] = useState<string>(id);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedPost, setSelectedPost] = useState<PostToEdit | null>(null);
    
    const navigate = useNavigate();
    

    const deleteComment = async () => {
        console.log("delete start");
        try{
          const userToken = localStorage.getItem("token");
          const response = await fetch(`${apiUrl}/api/Comment/${id}`,{
            method:'DELETE',
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${userToken}`,
            },
          });
          if(!response.ok){
            throw new Error('Response not ok');
          }
          alert("Comment Deleted Ok")
          navigate(0)
        }catch(error){
          console.log(error);
          alert(error)
        }
      }

      const handleEditClick = (post: PostToEdit) => {
        setSelectedPost(post);
        setIsModalOpen(true); 
      };
    
      const handleCloseModal = () => {
        setIsModalOpen(false);
        setSelectedPost(null);
        navigate(0);
      };
      
      const handlePostUpdated = () => {
        alert("Post Updated")
      };

    const handleThumbsUp = () => {
        console.log('ok');
        const token = localStorage.getItem('token');
        const email = localStorage.getItem('email');
        console.log(token)
        console.log(`${email}`)
        const sendTo: string = "Comment";
        const bool: boolean = true;
        if(email && token){
          handleThumbs(postId, email, token, bool, sendTo);
        }
      };
    
      const handleThumbsDown = () => {
        console.log('ok');
        const token = localStorage.getItem('token');
        const email = localStorage.getItem('email');
        console.log(token)
        console.log(`${email}`)
        const sendTo: string = "Comment";
        const bool: boolean = true;
        if(email && token){
          handleThumbs(postId, email, token, bool, sendTo);
        }
      };

    return(
        <div className="comment">
            <div className="comment-header">
                { userImage &&(
                    <div className="comment-user-thumbnail">
                        <img src={userImage} alt="User Thumbnail" />
                    </div>
                )}
                <div className="comment-user-info">
                    <div className="comment-user-name">{userEmail}</div>
                    <div className="comment-date">{date}</div>
                </div>
            </div>

            <div className="comment-body">{body}</div>
            <div className="thumbs">
                <button onClick={handleThumbsUp} className="thumb-button">
                    <span role="img" aria-label="thumbs up">👍</span>
                </button>
                <button onClick={handleThumbsDown} className="thumb-button">
                    <span role="img" aria-label="thumbs down">👎</span>
                </button>
                <span>{thumbsCount}</span>
            </div>
            <div className='options'>
                {isOwner && <button onClick={deleteComment}  title="Delete Post" className="delete">❌</button>}
                {isOwner && <button onClick={() => handleEditClick({id: id, content: body, type: "c"})} title="Edit Post" className="edit">📝</button>}
            </div>
            {selectedPost && (
              <EditPostModal
                isOpen={isModalOpen}
                post={selectedPost}
                onClose={handleCloseModal}
                onPostUpdated={handlePostUpdated}
              />
            )}
        </div>
    )
}

export default Comment;
