import React from 'react';
import Header from '../components/Header';
import LeftColumn from '../components/LeftColumn';
import './App.css';
import CommentSite from '../components/CommentSite';
import { useParams } from 'react-router-dom';

const CommentView: React.FC = () => {
    const { commentId } = useParams<{ commentId: string }>();

    if (!commentId) {
        return <div>Comment ID not found.</div>; 
    }

    return (
        <div className="app">
            <Header />
            <LeftColumn />
            <CommentSite commentId={commentId} />
        </div>
    );
};

export default CommentView;