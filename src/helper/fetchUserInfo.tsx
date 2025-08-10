import { handleRefreshToken } from "./handleRefreshToken";
import { logout } from "./logout";
const apiUrl = import.meta.env.VITE_API_URL;


export interface User {
    name: string;
    email: string;
    image: string;
  }
  
  export const fetchUserInfo = async (): Promise<User | null> => {
    try {
      const userToken = localStorage.getItem("token");
      if(!userToken){
         return {
        name: "",
        email: "",
        image: "/assets/user.jpg",
      };
      }
  
      const response = await fetch(`${apiUrl}/api/Auth`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${userToken}`,
        },
      });
      if (!response.ok) {
        if (response.status === 401) {
            const refToken = localStorage.getItem("refreshToken");
            if(refToken){
              const ref = await handleRefreshToken()
              if(ref){
                fetchUserInfo()
                console.log("refreshed")
              } else { logout()}
            }
        }
        throw new Error(`Error ${response.status}: ${response.statusText}`);
      }
    
  
      const data = await response.json();
  
      return {
        name: data.name,
        email: data.email,
        image: data.image,
      };
    } catch (error) {
      console.error("Error fetching user info:", error);
      return null;
    }
  };
  