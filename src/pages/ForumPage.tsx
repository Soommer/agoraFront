import React from 'react';
import Header from '../components/Header/Header';
import './App.css';
import ForumMainSite from '../components/ForumMainSite';
import { useParams } from 'react-router-dom';
import LeftColumn from '../components/LeftColumn/LeftColumn';

const ForumPage: React.FC = () => {
    
    const { forumId } = useParams<{ forumId: string }>();

    if (!forumId) {
        return <div>Comment ID not found.</div>; 
    }

  return (
    <div className="app">
      <Header />
      <LeftColumn />
      <ForumMainSite forumId={forumId}/>
    </div>
  );
};

export default ForumPage;