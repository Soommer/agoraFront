import React, { useState, useEffect } from 'react';
import './UserProfile.css';
import { fetchUserInfo } from '../../helper/fetchUserInfo';
const apiUrl = import.meta.env.VITE_API_URL;


interface User {
  name: string;
  email: string;
  image: string;
}

const UserProfile: React.FC = () => {
  const [user, setUser] = useState<User>({
    name: 'John Doe',
    email: 'john.doe@example.com',
    image: 'https://via.placeholder.com/150',
  });
  const [newEmail, setNewEmail] = useState(user.email);
  const [currentPassword, setCurrentPassword] = useState(''); 
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [uploadedPhoto, setUploadedPhoto] = useState<File | null>(null);

  useEffect(() => {
    getUserInfo();
  }, []);

  const getUserInfo = async () => {
    const fetchedUser = await fetchUserInfo();
    if (fetchedUser) {
      setUser(fetchedUser);
      setNewEmail(fetchedUser.email);
    }
  };
 
  const handleEmailChange = async () => {
    if (newEmail.trim() === '' || currentPassword.trim() === '') {
      alert('Please provide a valid email and your current password.');
      return;
    }

    try {
      const userToken = localStorage.getItem('token');
      const response = await fetch(`${apiUrl}/api/Auth/EmailChange`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${userToken}`,
        },
        body: JSON.stringify({
          email: newEmail, 
          password: currentPassword,
        }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText);
      }
      const resoult = await response.json();
      const userData: LoginInterface = resoult;
      if(userData){
        console.log(userData)
        localStorage.setItem('token', userData.jwtToken);
        localStorage.setItem('email', userData.useremail);
        console.log("ok")
      } else {
        const errorText = await response.text();
        throw new Error(errorText);
      }
      setUser({ ...user, email: resoult.email });
      alert('Email updated successfully!');
    } catch (error) {
      if(error instanceof Error){
        alert(`Error message: ${error.message}}`)
      } else{
        alert("Unknow error.")
      }
    }
  };

  const handlePasswordChange = async () => {
    if (newPassword.trim() === '' || confirmPassword.trim() === '') {
      alert('Please provide a valid password.');
      return;
    }
    try{
      const userToken = localStorage.getItem('token');
      const response = await fetch(`${apiUrl}/api/Auth/PasswordChange`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${userToken}`,
        },
        body: JSON.stringify({
          oldPassword: currentPassword,
          newPassword: newPassword, 
        }),
      });
      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText);
      };
    } catch (error ) {
      if(error instanceof Error){
        alert(`Error message: ${error.message}`);
      }else{
        alert("Unknow error.")
      }
    }

    setNewPassword('');
    setConfirmPassword('');
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      setUploadedPhoto(file);

      const reader = new FileReader();
      reader.onload = () => {
        if (reader.result) {
          setUser({ ...user, image: reader.result as string });
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmitPhoto = async () => {
    if (!uploadedPhoto) {
      alert('No photo selected to upload!');
      return;
    }
    const token = localStorage.getItem('token');


    const uploadUserImage : UploadImageInterface = {
      File: uploadedPhoto,
      FileName: "userprofile",
      ImageType: uploadedPhoto.type,
      FileDescryption: "User uploaded profile image"
    }

    const formData = new FormData();
    formData.append("File", uploadUserImage.File);
    formData.append("FileName", uploadUserImage.FileName);
    formData.append("ImageType", uploadUserImage.ImageType);
    formData.append("FileDescryption", uploadUserImage.FileDescryption);

    try {
      const response = await fetch(`${apiUrl}/api/Image/UserProfileImage`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
        body: formData,
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText);
      }

      alert('Photo uploaded successfully!');
    } catch (error) {
      if(error instanceof Error){
        alert(`Error message: ${error.message}`);
      }else{
        alert("Unknow error.")
      }
    }
  };



  return (
    <div className="user-profile">
      <h1>User Profile</h1>
      <div className="user-info main-post">
        <div className="main-post-header">
          <div className="main-post-user-thumbnail">
            <img src={user.image} alt="User" />
          </div>
          <div className="main-post-user-info">
            <p className="main-post-user-name">{user.name}</p>
            <p className="main-post-date">{user.email}</p>
          </div>
        </div>
      </div>
      <div className="change-email main-post">
        <h2>Change Email</h2>
        <input
          type="email"
          placeholder="New Email"
          value={newEmail}
          onChange={(e) => setNewEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Current Password"
          value={currentPassword}
          onChange={(e) => setCurrentPassword(e.target.value)}
        />
        <button onClick={handleEmailChange}>Zaktualizuj Email</button>
      </div>
      <div className="upload-photo main-post">
        <h2>Upload Photo</h2>
        <input type="file" accept="image/*" onChange={handlePhotoUpload} />
        <button onClick={handleSubmitPhoto}>Zaktualizuj zdjęcię</button>
      </div>
      <div className="change-password main-post">
        <h2>Zmień hasło</h2>
        <input
          type="password"
          placeholder="New Password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
        />
        <input
          type="password"
          placeholder="Confirm Password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
        />
        <input
          type="password"
          placeholder="Current Password"
          value={currentPassword}
          onChange={(e) => setCurrentPassword(e.target.value)}
        />
        <button onClick={handlePasswordChange}>Zmień hasło</button>
      </div>
    </div>
  );
};

export default UserProfile;
