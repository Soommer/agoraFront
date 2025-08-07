import React, { useState } from 'react';
import './Login.css';
import { useNavigate } from 'react-router-dom';
const apiUrl = import.meta.env.VITE_API_URL;


const Login: React.FC = () => {
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  let navigate = useNavigate();

  const handleEmailChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(event.target.value);
  };

  const handlePasswordChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(event.target.value);
  };
  const reddirectToRegister = () => {
    return navigate("/register")
}

  const handleLogin = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);
    try{
      const response = await fetch(`${apiUrl}/api/Auth/Login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({email, password}),
      });
      if(!response.ok){
        throw new Error('Login failed');
      }
      
      const resoult = await response.json();

      const userData: LoginInterface = resoult;
      if(userData){
        console.log(userData)
        localStorage.setItem('token', userData.jwtToken);
        localStorage.setItem('email', userData.useremail);
        localStorage.setItem('refreshToken', userData.refreshToken);
        console.log("ok")
        return navigate("/");
      } else {
        throw new Error('Token not found.')
      }
    } catch(error){
      setError((error as Error).message);
    }
  };

  return (
    <div className='login-body'>
      <div className="login-container">
      <form onSubmit={handleLogin} className="login-form">
        <img src="/path/to/logo.png" alt="Logo" className="logo" />
        <h2>Login</h2>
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
        {error && <p style={{ color: 'red' }}>{error}</p>}
        <button type="submit" className="login-button">Login</button>
        <div className='register-redirect'>
            <b onClick={reddirectToRegister}>Dont have a account, Register.</b>
      </div>
      </form>

    </div>
    </div>
  );
};

export default Login;

