import React from 'react';
import Header from '../components/Header/Header';
import './App.css';
import LeftColumn from '../components/LeftColumn/LeftColumn';
import UserProfile from '../components/UserProfile/UserProfile'; 

const UserPage: React.FC = () => {
    

  return (
    <div className="app">
      <Header />
      <LeftColumn />
      <UserProfile />
    </div>
  );
};

export default UserPage;