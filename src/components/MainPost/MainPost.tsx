import React, { useState } from 'react';
import './MainPost.css';
import Reply from '../Replay/Replay';
import handleThumbs from '../../helper/handleThumbs';
import { useNavigate } from 'react-router-dom';
import EditPostModal from '../ModalEdit/modalEdit';
const apiUrl = import.meta.env.VITE_API_URL;


interface PostToEdit {
  id: string;
  content: string;
  type: string;
}

const MainPost: React.FC<PostInterface> = ({ id, title, body, date, userName,isOwner, votes, image, userImage }) => {
  const [thumbsCount] = useState(votes);
  const navigate = useNavigate();
  const [postId] = useState<string>(id);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPost, setSelectedPost] = useState<PostToEdit | null>(null);

  const deletePost = async () => {
    console.log("delete start");
    try{
      const userToken = localStorage.getItem("token");
      const response = await fetch(`${apiUrl}/api/Post/${id}`,{
        method:'DELETE',
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${userToken}`,
        },
      });
      if(!response.ok){
        throw new Error('Response not ok');
      }
      alert("Post Deleted Ok")
      navigate("/")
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
    const sendTo: string = "Post";
    const bool: boolean = true;
    if (email && token) {
      handleThumbs(postId, email, token, bool, sendTo);
    }
  };

  const handleThumbsDown = () => {
    const token = localStorage.getItem('token');
    const email = localStorage.getItem('email');
    const sendTo: string = "Post";
    const bool: boolean = false;
    if (email && token) {
      handleThumbs(postId, email, token, bool, sendTo);
    }
  };

  const handleReplySubmit = async (reply: string) => {
    const token = localStorage.getItem('token');
    try {
      if (!token) {
        alert('You need to be logged in to reply.');
        return;
      }
      const requestData = {
        postId,
        body: reply,
      };

      const response = await fetch(`${apiUrl}/api/Comment`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(requestData),
      });

      if (response.ok) {
        navigate(0);
      } else {
        const errorData = await response.json();
        alert(`Failed to submit comment: ${errorData.message || 'Unknown error'}`);
      }
    } catch (error) {
      console.error('Error submitting comment', error);
      alert('Error occurred while submitting comment.');
    }
  };

  return (
    <div className="main-post">
      <div className="main-post-header">
        {userImage &&(
          <div className="main-post-user-thumbnail">
            <img src={userImage} alt="User Thumbnail" />
          </div>
        )}
        <div className="main-post-user-info">
          <div className="main-post-user-name">{userName}</div>
          <div className="main-post-date">{date}</div>
        </div>
      </div>
      <div className="main-post-title">{title}</div>
      {image && (
        <div className="main-post-image">
          <img src={image} alt="Post Visual" />
        </div>
      )}
      <div className="main-post-body">{body}</div>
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
        {isOwner && <button onClick={deletePost} title="Delete Post" className="delete">❌</button>}
        {isOwner && <button onClick={() => handleEditClick({id: id, content: body, type: "p"})} title="Edit Post" className="edit">📝</button>}
      </div>
      <Reply onSubmit={handleReplySubmit} />

      {selectedPost && (
        <EditPostModal
          isOpen={isModalOpen}
          post={selectedPost}
          onClose={handleCloseModal}
          onPostUpdated={handlePostUpdated}
        />
      )}
    </div>
  );
};

export default MainPost;
