import React, { useEffect, useState } from 'react';
import './LeftColumn.css';
import { useNavigate } from 'react-router-dom';
import { logout } from '../../helper/logout';
const apiUrl = import.meta.env.VITE_API_URL;




const LeftColumn: React.FC = () => {
  const navigate = useNavigate();
  const [forums, setForums] = useState<GetUserForums[]>([]);

  const getUserForums = async () => {
    const userToken = localStorage.getItem('token');
    if(userToken){
      try{
        const response = await fetch(`${apiUrl}/api/Forum/getUserForums`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${userToken}`
          }});
      if (!response.ok) {
        if (response.status === 401) {
            logout();
            throw new Error("User logged out.");
        }
        throw new Error(`Error ${response.status}: ${response.statusText}`);
      }
          const userData: GetUserForums[] = await response.json();
          setForums(userData);

      } catch (error) {
        if (error instanceof Error) {
          console.log(`Error message: ${error.message}`)
        } else {
          console.log("Unknow error")
        }
      }
    };
  }

  useEffect(() => {
    getUserForums()
  }, []);

  const navigateToHome = () =>{
    navigate('/')
  }

  const goToForum = (forumId: string) => {
    navigate(`/Forum/GetById/${forumId}`)
    navigate(0)
  }

  return (
    <div className="left-column">
      <ul>
        <li onClick={navigateToHome}>Strona Główna</li>
        {forums.map((forum) => (
          <li onClick={() => goToForum(forum.forumId)} key={forum.forumId}>
            {forum.forumName}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default LeftColumn;
