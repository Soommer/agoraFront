import React, { useState } from 'react';
import './AddPost.css';
import AddPostInteface from '../interfaces/AddPostInterface';
import { logout } from '../helper/logout';
const apiUrl = import.meta.env.VITE_API_URL;

interface AddPostProps {
  forumId: string; 
  onPostAdded?: () => void; 
}

const AddPost: React.FC<AddPostProps> = ({ forumId, onPostAdded }) => {
  const [title, setTitle] = useState<string>('');
  const [body, setBody] = useState<string>('');
  const [image, setImage] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<boolean>(false);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      setImage(file);
    }
  };

  const handleSubmit = async () => {
    if (!title.trim() || !body.trim()) {
      setError('Title and body are required.');
      return;
    }

    const token = localStorage.getItem('token');

    if (!token) {
      setError('You must be logged in to post.');
      return;
    }

    const postFormData: AddPostInteface = {
      title: title,
      body: body,
      forumId: forumId,
    };

    try {
      setError(null);
      setSuccess(false);

      const response = await fetch(`${apiUrl}/api/Post`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(postFormData),
      });

      if (!response.ok) {
        if (response.status === 401) {
            logout();
            throw new Error("User logged out.");
        }
        throw new Error(`Error ${response.status}: ${response.statusText}`);
      }

      const postResult = await response.json(); 

      if (image) {
        const imageFormData = new FormData();
        imageFormData.append('File', image);
        imageFormData.append('PostId', postResult.id); 

        const imageResponse = await fetch(`${apiUrl}/api/Image/PostImage?FileName=postImage&ImageType=${image.type}&FileDescryption=Post%20post%20image`, {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: imageFormData,
        });

        if (!imageResponse.ok) {
          const errorText = await imageResponse.text();
          throw new Error(errorText);
        }
      }

      setSuccess(true);
      setTitle('');
      setBody('');
      setImage(null);
      if (onPostAdded) {
        onPostAdded(); 
      }
    } catch (error) {
      if(error instanceof Error){
        alert(`Error message: ${error.message}}`)
      } else{
        alert("Unknow error.")
      }
    }
  };

  return (
    <div className="add-post">
      <h2>Add a New Post</h2>
      {error && <div className="error">{error}</div>}
      {success && <div className="success">Post added successfully!</div>}

      <form>
        <div className="form-group">
          <label htmlFor="title">Title:</label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter post title"
          />
        </div>

        <div className="form-group">
          <label htmlFor="body">Body:</label>
          <textarea
            id="body"
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder="Enter post body"
          ></textarea>
        </div>

        <div className="form-group">
          <label htmlFor="image">Image (optional):</label>
          <input
            type="file"
            id="image"
            accept="image/*"
            onChange={handleImageChange}
          />
        </div>

        <button type="button" onClick={handleSubmit}>
          Submit
        </button>
      </form>
    </div>
  );
};

export default AddPost;
