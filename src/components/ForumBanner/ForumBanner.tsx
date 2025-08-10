import React, { useState } from 'react';
import './ForumBanner.css';
import { useNavigate } from 'react-router-dom';
import { joinForum } from '../../helper/joinForum';
import { removeFromForum } from '../../helper/removeFromForum';



const ForumBanner: React.FC<ForumInterface> = ({ id, name, descryption, users, bannerUrl, miniatureUrl, createdAt, isInForum }) => {
  const [forumId] = useState<string>(id);
  const navigate = useNavigate();

  const navigateToAddPost = () => {
    navigate(`/AddPost/${forumId}`);
  };

  const joinToForum = () => {
    const token = localStorage.getItem('token');
    if (token) {
      joinForum(token, id);
    } else {
      console.error("No token");
    }
  };

  const removeUserFromForum = () => {
    const token = localStorage.getItem('token');
    if (token) {
      removeFromForum(token, id);
    } else {
      console.error("No token");
    }
  };

  return (
    <div className="forum-banner">
      <div className="banner-image" style={{ backgroundImage: `url(${bannerUrl})` }}></div>

      <img src={miniatureUrl} alt={`${name} miniature`} className="miniature-image" />

      <div className="content-wrapper">
        <div className="forum-info">
          <h1 className="forum-name">{name}</h1>
          <p className="description">{descryption}</p>
          <div className="meta-info">
            <span className="user-number">{users} Użytkowników</span>
            <span className="created-date">Utworzono {createdAt.slice(0,10).replace(/-/g, "/")}</span>
          </div>
          <div className="button-list">
            {isInForum ? (
              <button id="remove-button" onClick={removeUserFromForum}>Wyjdz</button>
            ) : (
              <button id="join-button" onClick={joinToForum}>Dołącz</button>
            )}
            <button id="add-post" onClick={navigateToAddPost}>Dodaj Post</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForumBanner;
