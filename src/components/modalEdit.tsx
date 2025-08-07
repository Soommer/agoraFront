import React, { useState, ChangeEvent } from 'react';
import './ModalEdit.css'
const apiUrl = import.meta.env.VITE_API_URL;


interface PostToEdit {
  id: string;
  content: string;
  type: string;
}

interface EditPostModalProps {
  isOpen: boolean;
  post: PostToEdit;
  onClose: () => void;          
  onPostUpdated: (p: PostToEdit) => void; 
}

const EditPostModal: React.FC<EditPostModalProps> = ({
  isOpen,
  post,
  onClose,
  onPostUpdated,
}) => {
  const [content, setContent] = useState(post.content);


  if (!isOpen) {
    return null;
  }

  const handleSave = async () => {
    let path: string = "";

    try {
      if(post.type === "p"){
        path = `${apiUrl}/api/Post/${post.id}`
      } else if(post.type === "c") {
        path = `${apiUrl}/api/Comment/${post.id}`
      } else{
        throw new Error("Zły typ")
      }
      const userToken = localStorage.getItem("token");
      const response = await fetch(path, {
        method: 'PUT',
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${userToken}`,
          },
        body: JSON.stringify(content),
      });

      if (!response.ok) {
        throw new Error(`Błąd zapisu posta: ${response.status}`);
      }

      const updatedPost = (await response.json()) as PostToEdit;

      onPostUpdated(updatedPost);

      onClose();
    } catch (error) {
      console.error('Błąd podczas aktualizacji:', error);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-container">
        <h2>Edytuj post</h2>

        <textarea
          value={content}
          onChange={(e: ChangeEvent<HTMLTextAreaElement>) => setContent(e.target.value)}
          className="modal-textarea"
        />

        <div className="modal-buttons">
          <button onClick={handleSave}>Save</button>
          <button onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
};

export default EditPostModal;
