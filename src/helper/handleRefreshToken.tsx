
const apiUrl = import.meta.env.VITE_API_URL;

export const handleRefreshToken = async() => {
    try{
        const refreshToken = localStorage.getItem("refreshToken");
        if (!refreshToken){
            throw new Error("No Ref token");
        }
        const response = await fetch(`${apiUrl}/api/Auth/RefreshToken`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({refreshToken})
        });
        if(!response.ok){
            throw new Error('refresh failed');
        }
        const resoult = await response.json();

        const userData: LoginInterface = resoult;
        if(userData){
            console.log(userData)
            localStorage.setItem('token', userData.jwtToken);
            localStorage.setItem('email', userData.useremail);
            localStorage.setItem('refreshToken', userData.refreshToken);
            return true;
        } else {
            throw new Error("No token in response")
        }
    } catch(error){
        console.log(error);
        return false
    }
}