import React, { useState } from 'react';
import './Replat.css';


interface ReplyProps {
  onSubmit: (reply: string) => void;
}

const Reply: React.FC<ReplyProps> = ({ onSubmit }) => {
  const [reply, setReply] = useState('');

  const handleReplyChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    setReply(event.target.value);
  };

  const handleReplySubmit = () => {
    if (reply.trim()) {
      onSubmit(reply);
      setReply('');
    }
  };

  return (
    <div className="reply">
      <textarea
        value={reply}
        onChange={handleReplyChange}
        placeholder="Napisz swoją odpowiedz...."
      />
      <button onClick={handleReplySubmit}>Dodaj</button>
    </div>
  );
};

export default Reply;
