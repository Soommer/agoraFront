import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Register.css';
const apiUrl = import.meta.env.VITE_API_URL;


const Register: React.FC = () => {
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState<string | null>(null);

    let navigate = useNavigate();

    const handleUsernameChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setUsername(event.target.value);
    };

    const handleEmailChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setEmail(event.target.value);
    };

    const handlePasswordChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setPassword(event.target.value);
    };

    const handleConfirmPasswordChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setConfirmPassword(event.target.value);
    };

    const reddirectToLogin = () => {
        return navigate("/login")
    }

    const handleSubmit = async (event: React.FormEvent) => {
        event.preventDefault();

        if (password !== confirmPassword) {
            alert("Passwords do not match");
        return;
        }
        try{
            const response = await fetch(`${apiUrl}/api/Auth/Register`, {
                method: 'POST',
                headers: {
                'Content-Type': 'application/json',
            },
                body: JSON.stringify({ username, email, password, roles: ["User"]}),
            });
            if(!response.ok){
                throw new Error('Login failed');
            }

            const resoult = await response.json();
            console.log(resoult);
            const token: string = resoult.jwtToken;
            if(token){
                localStorage.setItem('token', token);
                console.log("ok")
                return navigate("/");
            } else {
                throw new Error('Token not found.')
            }
        } catch(error){
            setError((error as Error).message)
        }
        
  
  };

  return (
    <div className='register-body'>
            <div className="register-container">
      <form onSubmit={handleSubmit} className="register-form">
        <img src="/path/to/logo.png" alt="Logo" className="logo" />
        <h2>Register</h2>
        <div className="form-group">
          <label htmlFor="username">Username</label>
          <input
            type="text"
            id="username"
            value={username}
            onChange={handleUsernameChange}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={handleEmailChange}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={handlePasswordChange}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="confirmPassword">Confirm Password</label>
          <input
            type="password"
            id="confirmPassword"
            value={confirmPassword}
            onChange={handleConfirmPasswordChange}
            required
          />
        </div>
        <button type="submit" className="register-button">Register</button>
        {error && <p style={{ color: 'red' }}>{error}</p>}
        <div className='login-redirect'>
            <b onClick={reddirectToLogin}>Arleady have a account, Login.</b>
        </div>
      </form>
    </div>
    </div>

  );
};

export default Register;
