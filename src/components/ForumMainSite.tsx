import { useEffect, useState } from "react";
import MainSitePost from './MainSitePost';
import './Content.css';
import ForumBanner from "../components/ForumBanner/ForumBanner";
const apiUrl = import.meta.env.VITE_API_URL;


interface CommentSiteProps {
    forumId: string;
}

interface GetPostsInterface {
    posts: PostInterface[];
}

const fetchPosts = async (forumId: string, page: number, filter: string): Promise<GetPostsInterface> => {
    try {
        const token = localStorage.getItem('token');
        const response = await fetch(`${apiUrl}/api/Post?ForumId=${forumId}&Page=${page}&PageSize=10&Filter=${filter}`, {
            method: "GET",
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`,
            },
        });

        if (response.status === 204) {
            return { posts: [] }; 
        }

        if (!response.ok) {
            throw new Error('Response not ok');
        }

        return await response.json();
    } catch (error) {
        console.error(error);
        throw error;
    }
};

const ForumMainSite: React.FC<CommentSiteProps> = ({ forumId }) => {
    const [forum, setForum] = useState<ForumInterface>();
    const [loading, setLoading] = useState<boolean>(true);
    const [postsLoading, setPostsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const [page, setPage] = useState<number>(1);
    const [hasMore, setHasMore] = useState<boolean>(true);
    const [postData, setPostData] = useState<PostInterface[]>([]);
    const [filter, setFilter] = useState<string>("ByVotesAscending");

    useEffect(() => {
        const token = localStorage.getItem('token');
        const fetchForumInfo = async () => {
            try {
                const response = await fetch(`${apiUrl}/api/Forum/GetById?id=${forumId}`, {
                    method: "GET",
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${token}`,
                    },
                });

                if (!response.ok) {
                    throw new Error('Response not ok');
                }

                const result: ForumInterface = await response.json();
                setForum(result);
            } catch (error) {
                setError((error as Error).message);
            } finally {
                setLoading(false);
            }
        };

        fetchForumInfo();
    }, [forumId]);

    const fetchForumPosts = async (currentPage: number, selectedFilter: string, reset = false) => {
        if (postsLoading || !hasMore) return;
        
        setPostsLoading(true);

        try {
            const results = await fetchPosts(forumId, currentPage, selectedFilter);

            if (results.posts.length === 0) {
                setHasMore(false);
            } else {
                setPostData((prevPosts) => reset ? results.posts : [...prevPosts, ...results.posts]);
                setPage(currentPage + 1); 
            }
        } catch (err) {
            setError((err as Error).message);
        } finally {
            setPostsLoading(false);
        }
    };

    useEffect(() => {
        setPage(1);
        setHasMore(true);
        setPostData([]); 
        fetchForumPosts(1, filter, true);
    }, [forumId, filter]); 

    const handleFilterChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setFilter(e.target.value);
    };

    if (loading) return <div className="content">Ładowanie...</div>;
    if (error) return <div className="content">Błąd: {error}</div>;

    return (
        <div className="content">
            <ForumBanner
                id={forum!.id}
                name={forum!.name}
                descryption={forum!.descryption}
                createdAt={forum!.createdAt}
                bannerUrl={forum!.bannerUrl}
                miniatureUrl={forum!.miniatureUrl}
                users={forum!.users}
                createdByUserId={forum!.createdByUserId}
                isInForum={forum!.isInForum}
            />

            <div className="filter-container">
                <label htmlFor="filter">Sortuj według:</label>
                <select id="filter" value={filter} onChange={handleFilterChange}>
                    <option value="ByVotesAscending">Głosy rosnąco</option>
                    <option value="ByVotesDescending">Głosy malejąco</option>
                    <option value="ByNewest">Data najnowsze</option>
                </select>
            </div>

            {postData.map((post) => (
                <MainSitePost
                    key={post.id}
                    id={post.id}
                    votes={post.votes}
                    title={post.title}
                    body={post.body}
                    date={post.date}
                    userName={post.userName}
                    thumbnail={post.thumbnail}
                    forumId={post.forumId}
                    forumName={post.forumName}
                    isOwner={post.isOwner}
                    userImage={post.userImage}
                    imageId=""
                    image=""
                />
            ))}

            {hasMore && (
                <button onClick={() => fetchForumPosts(page, filter)} disabled={postsLoading}>
                    {postsLoading ? 'Ładowanie...' : 'Załaduj więcej'}
                </button>
            )}
            {!hasMore && <div>Brak więcej postów.</div>}
        </div>
    );
};

export default ForumMainSite;
