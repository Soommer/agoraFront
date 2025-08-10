import { useEffect, useState } from "react";
import MainPost from "../MainPost/MainPost";
import Comment from "../Comment/Comment";
import '../Content.css';
const apiUrl = import.meta.env.VITE_API_URL;


interface CommentSiteProps {
    commentId: string;
}

const CommentSite: React.FC<CommentSiteProps> = ({ commentId }) => {

    const [mainPost, setMainPost] = useState<PostInterface>();
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);



    const [page] = useState<number>(1);
    const [commentsList, setCommentsList] = useState<GetCommentsInterface>();
    const [pageSize] = useState<number>(20);
    const [filter] = useState<string>("ByVotesAscending");
    const [image, setImage] = useState<string | null>(null);
    

    // Main Post
    useEffect(() =>{
        const fetchMainPost = async () =>{
        try{
            const userToken = localStorage.getItem("token");
            let response: Response;
            if(userToken){
                response = await fetch(`${apiUrl}/api/Post/single?id=${commentId}`, {
                    method: "GET",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${userToken}`,
                      },
                });
            }else{
                response = await fetch(`${apiUrl}/api/Post/single?id=${commentId}`, {
                    method: "GET",
                    headers:{
                        'Content-Type': 'application/json',
                    },
                });
            }
 
            if(!response.ok){
                throw new Error('Response not ok');
            }
            const resoult:PostInterface = await response.json();
            setMainPost(resoult);

            if (resoult?.imageId){
                const imageResponse = await fetch(`${apiUrl}/api/Image/single?ImageId=${resoult.imageId}`);
                if(!imageResponse.ok){
                    throw new Error('Image response Failed.');
                }
                const img: ImagePath = await imageResponse.json(); 
                setImage(img.imagePath);

            }
        } catch(error) {
            console.log(error);
            setError((error as Error).message);
        } finally {
            setLoading(false);
        }
    };
    fetchMainPost();
    }, []);
        
    useEffect(() =>{
        const fetchComments = async () => {
            console.log("Comment fetch started");
            try{
                const userToken = localStorage.getItem("token");
                let response: Response;
                if(userToken){
                    response = await fetch(`${apiUrl}/api/Comment?id=${commentId}&Page=${page}&PageSize=${pageSize}&Filter=${filter}`, {
                        method: "GET",
                        headers: {
                            "Content-Type": "application/json",
                            Authorization: `Bearer ${userToken}`,
                          },
                    });
                } else {
                    response = await fetch(`${apiUrl}/api/Comment?id=${commentId}&Page=${page}&PageSize=${pageSize}&Filter=${filter}`, {
                        method: "GET",
                        headers:{
                            'Content-Type': 'application/json',
                        },
                    });
                }

                console.log("resoults");
                const resoult: GetCommentsInterface = await response.json();
                console.log(resoult);
                setCommentsList(resoult);
            }catch{
                console.log(error);
                setError((error as unknown as Error).message);
            }finally{
                setLoading(false);
            }
        };
        fetchComments();
    }, []);

    console.log(mainPost);

    if(loading){
        return <div className="content">Loading</div>
      }
    
    if(error){
        return <div className="content"> Error: {error} </div>
      }
    if(mainPost){
        return (
            <div className="content">
                <MainPost
                    id={commentId}
                    title={mainPost.title}
                    body={mainPost.body}
                    date={mainPost.date}
                    userName={mainPost.userName}
                    votes={mainPost.votes}
                    thumbnail={mainPost.thumbnail}
                    isOwner={mainPost.isOwner}
                    forumId={mainPost.forumId}
                    forumName={mainPost.forumName}
                    image={image}
                    imageId={mainPost.imageId}
                    userImage={mainPost.userImage}
                />
                {commentsList?.comments?.map((comm) =>(
                    <Comment
                        key={comm.id}
                        id={comm.id}
                        body={comm.body}
                        date={comm.date}
                        isOwner={comm.isOwner}
                        userEmail={comm.userEmail}
                        votes={comm.votes}
                        thumnail={comm.thumnail}
                        userImage={comm.userImage}
                    />
                ))}
                
            </div>
        )
    }
    
}

export default CommentSite;