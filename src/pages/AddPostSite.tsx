import React from 'react';
import Header from '../components/Header/Header';
import LeftColumn from '../components/LeftColumn/LeftColumn';
import './App.css';
import AddPost from '../components/AddPost/AddPost';
import { useParams } from 'react-router-dom';

const AddPostSite: React.FC = () => {
    const { forumId } = useParams<{ forumId: string }>();

    if (!forumId) {
        return <div>Comment ID not found.</div>; 
    }

    return (
        <div className="app">
            <Header />
            <LeftColumn />
            <AddPost forumId={forumId} />
        </div>
    );
};

export default AddPostSite;