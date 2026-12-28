import { useEffect, useState } from "react";

export default function InfiniteScroll() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [posts, setPosts] = useState([]);

  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const fetchPosts = async () => {
    if (loading || !hasMore) return;

    setLoading(true);
    setError(null);
    try {
      const res = await fetch(
        `https://jsonplaceholder.typicode.com/posts?_page=${page}&_limit=10`,
      );
      if (!res.ok) {
        throw new Error("something went wrong");
      }
      const data = await res.json();

      if (data.length === 0) {
        setHasMore(false);
      } else {
        setPosts((prev) => [...prev, ...data]);
        setPage((prev) => prev + 1);
      }
    } catch (error) {
      console.error(error);
      setError(error.message || "something went wrong");
    } finally {
      setLoading(false);
    }
  };

  //   as component load
  useEffect(() => {
    fetchPosts();
  }, []);

  //   when we scroll
  useEffect(() => {
    const handleScroll = () => {
      const scrolledFromTop = window.scrollY;
      const windowHeight = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;
      // document.documentElement →   The HTML root element (<html>)
      // .scrollHeight →  The total content height, including content outside the visible screen.

      //   - 100 means start fetching the next posts when the user is 100px away from the bottom of the page.
      if (scrolledFromTop + windowHeight >= docHeight - 100) {
        fetchPosts();
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [page, hasMore, loading]);

  return (
    <div className="max-w-2xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-5">Infinite Scroll</h1>

      <div className="space-y-4">
        {posts.map((post) => (
          <div key={post.id} className="p-4 border rounded-lg shadow-sm">
            <h2 className="font-semibold text-lg">{post.title}</h2>

            <p className="text-gray-600 mt-2">{post.body}</p>
          </div>
        ))}
      </div>

      {loading && <p className="text-center py-5">Loading...</p>}
      {error && <p className="text-center text-red-600 py-5">{error}</p>}

      {!hasMore && (
        <p className="text-center py-5 text-gray-500">No more posts</p>
      )}
    </div>
  );
}
