import React, { useEffect, useState } from 'react';
import '../Content.css';
import MainSitePost from '../MainSitePost';
const apiUrl = import.meta.env.VITE_API_URL;


interface GetPostsInterface {
  posts: PostInterface[];
}

const MainSite: React.FC = () => {
  const [postData, setPostData] = useState<PostInterface[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState<number>(1);
  const [hasMore, setHasMore] = useState<boolean>(true);
  const [filter, setFilter] = useState<string>('ByVotesAscending');

  const fetchPosts = async (forumId: string, page: number, filter: string): Promise<GetPostsInterface> => {
    try {
      const userToken = localStorage.getItem("token");
      let response: Response;
      if(userToken){
        response = await fetch(`${apiUrl}/api/Post?ForumId=${forumId}&Page=${page}&PageSize=10&Filter=${filter}`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${userToken}`,
          },
        });
      } else{
        response = await fetch(`${apiUrl}/api/Post?ForumId=${forumId}&Page=${page}&PageSize=10&Filter=${filter}`, {
          method: "GET",
          headers: { 'Content-Type': 'application/json' },
        });
      }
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

  const fetchData = async (currentPage: number, selectedFilter: string) => {
    if (loading || !hasMore) return;

    setLoading(true);
    try {
      const response = await fetchPosts('3fa85f64-5717-4562-b3fc-2c963f66afa6', currentPage, selectedFilter);

      if (response.posts.length === 0) {
        setHasMore(false); 
      } else {
        setPostData((prevPosts) => (currentPage === 1 ? response.posts : [...prevPosts, ...response.posts]));
        console.log(postData)
        setPage(currentPage + 1);
      }
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setPostData([]); 
    setPage(1);
    setHasMore(true);
    fetchData(1, filter);
  }, [filter]);

  if (error) {
    return <div className="content">Błąd: {error}</div>;
  }

  return (
    <div className="content">
      <div className="filter-container">
        <label htmlFor="filter">Sortuj według:</label>
        <select id="filter" value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="ByVotesAscending">Głosy rosnąco</option>
          <option value="ByVotesDescending">Głosy malejąco</option>
          <option value="ByDateAscending">Data rosnąco</option>
          <option value="ByDateDescending">Data malejąco</option>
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
          isOwner= {post.isOwner}
          thumbnail={post.thumbnail}
          forumId={post.forumId}
          forumName={post.forumName}
          userImage={post.userImage}
          imageId={''}
          image={''}
        />
      ))}

      {hasMore ? (
        <button onClick={() => fetchData(page, filter)} disabled={loading}>
          {loading ? 'Ładowanie...' : 'Załaduj więcej'}
        </button>
      ) : (
        <div className="no-more-posts">Nie ma więcej</div>
      )}
    </div>
  );
};

export default MainSite;
