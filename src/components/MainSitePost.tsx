import React, { useState } from 'react'
import '../components/MainPost/MainPost.css';
import { useNavigate } from 'react-router-dom';


const MainSitePost: React.FC<PostInterface> = ({ id ,title, body, date, userName, votes,isOwner, forumId, forumName , userImage}) => {

    const navigate = useNavigate();
    const [thumbsCount] = useState(votes);
    const [postId] = useState<string>(id);

    const handleClick = () => {
      navigate(`/comment/${postId}`);
    }
    const goToForum = () => {
      navigate(`/Forum/GetById/${forumId}`)
    }
    return (
    <div className="main-post" >
      <div className="main-post-header">
        { userImage && (
          <div className="main-post-user-thumbnail">
            <img src={userImage} alt="User Thumbnail" />
          </div>
        )}
        <div className="main-post-user-info">
          <div className="main-post-user-name">{userName}</div>
          <div className="isOvner">
            {isOwner && <span>✅</span>}
          </div>
          <div className="main-forum-name" onClick={goToForum}>{forumName}</div>
          <div className="main-post-date">{date}</div>
        </div>
        </div>
        <div className="main-post-title" onClick={handleClick}>{title}</div>
        <div className="main-post-body">{body}</div>
        <div className="thumbs">
          <span>{thumbsCount}</span>
        </div>
    </div>
    )
}

export default MainSitePost