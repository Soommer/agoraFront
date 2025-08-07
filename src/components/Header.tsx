import React, { useEffect, useState } from "react";
import "./Header.css";
import { fetchUserInfo } from "../helper/fetchUserInfo";
import { useNavigate } from "react-router-dom";
import isUserLogged from '../helper/auth';
const apiUrl = import.meta.env.VITE_API_URL;

const Header: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>(""); // Stan dla wyszukiwania
  const [searchResults, setSearchResults] = useState<GetSearchResoults[]>([]); // Stan dla wyników wyszukiwania
  const [isSearching, setIsSearching] = useState<boolean>(false); // Czy trwa wyszukiwanie

  interface UserImage {
    image: string;
  }

  const [userImage, setUserImage] = useState<UserImage | null>(null);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  useEffect(() => {
    const loggedIn = isUserLogged();
    setIsLoggedIn(loggedIn);
    getUserImage();
  }, []);

  const logoutUser = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('email');
    navigate(0);
  };

  const navigateToLogin = () => {
    navigate('/login');
  };

  const navigateToUserProfile = () => {
    navigate('/userProfile');
  };

  const navigateToForum = (forumId: string) => {
    navigate(`/Forum/GetById/${forumId}`);
  }

  const getUserImage = async () => {
    const fetchedUser = await fetchUserInfo();
    if (fetchedUser) {
      setUserImage(fetchedUser);
    }
  };

  const fetchSearchResults = async (query: string) => {
    if (query.length < 2) {
      setSearchResults([]);
      return;
    }

    setIsSearching(true);
    try {
      const response = await fetch(`${apiUrl}/api/Forum/Search?searchQuery=${query}`, {
        method: "GET",
        headers: { "Content-Type": "application/json" }
      });

      if (!response.ok) {
        throw new Error("Search request failed");
      }

      const results = await response.json();
      setSearchResults(results);
    } catch (error) {
      console.error(error);
      setSearchResults([]);
    } finally {
      setIsSearching(false);
    }
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);
    fetchSearchResults(query);
  };

  return (
    <header className="header">
      <div className="header-logo">
        <img src="/assets/logo.jpg" alt="Site Logo" />
      </div>
      
      <div className="header-search">
        <input 
          type="text" 
          placeholder="Search..." 
          value={searchQuery} 
          onChange={handleSearchChange}
        />
        {searchQuery && (
          <div className="search-results">
            {isSearching ? (
              <p>Searching...</p>
            ) : searchResults.length > 0 ? (
              searchResults.map((result, index) => (
                <div key={index} className="search-item" onClick={() => navigateToForum(result.forumId)}>
                  {result.forumName}
                </div>
              ))
            ) : (
              <p>No results found</p>
            )}
          </div>
        )}
      </div>

      <div className="header-user">
        <div className="user-thumbnail" onClick={toggleMenu}>
          <img 
            src={userImage?.image ? userImage.image : "/assets/default-user.png"} 
            alt="User Thumbnail" 
          />
        </div>
        
        {menuOpen && (
          <div className="user-menu">
            <ul>
              <li onClick={navigateToUserProfile}>Profile</li>
              {isLoggedIn ? (
                <li onClick={logoutUser}>LoggOut</li>
              ) : (
                <li onClick={navigateToLogin}>Login</li>
              )}
            </ul>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
