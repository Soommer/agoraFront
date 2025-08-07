import { useNavigate } from "react-router-dom";

export async function logout(){
    const navigate = useNavigate();

    localStorage.removeItem('token');
    localStorage.removeItem('email');
    navigate(0);
}