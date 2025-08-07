const apiUrl = import.meta.env.VITE_API_URL;


export async function removeFromForum(userToken:string, forumId: string){
    try{
        const response = await fetch(`${apiUrl}/api/Forum/remove/${forumId}`,{
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${userToken}`
            }
        })
        if(!response.ok){
            console.log(response);
            throw new Error('Failed to join');
        }
    } catch (err){
        console.error(err);
    }
}