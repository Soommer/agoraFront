import React from 'react';
import Header from '../components/Header';
import './App.css';
import LeftColumn from '../components/LeftColumn';
import UserProfile from '../components/UserProfile';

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