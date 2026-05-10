import { useEffect, useState } from "react";
import VideoCard from "./components/VideoCard";

function App() {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  // Fetch videos
  const fetchVideos = async (pageNumber) => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `https://api.freeapi.app/api/v1/public/youtube/videos?page=${pageNumber}&limit=12`,
        { cache: "no-store" },
      );

      if (!response.ok) {
        throw new Error("Failed to fetch videos");
      }

      const result = await response.json();

      const newVideos = result.data.data || [];

      setVideos(newVideos);

      // If less than 12 videos → no next page
      setHasMore(newVideos.length === 12);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Load videos on page change
  useEffect(() => {
    fetchVideos(page);
  }, [page]);

  // Loading state
  if (loading && videos.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center text-2xl font-semibold">
        Loading videos...
      </div>
    );
  }

  // Error state
  if (error && videos.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <p className="text-red-600 text-xl font-semibold">{error}</p>
        <button
          onClick={() => fetchVideos(page)}
          className="bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-6 text-center">
        <h1 className="text-4xl font-bold text-red-600">YouTube Videos UI</h1>
      </div>

      {/* Error on pagination */}
      {error && <p className="text-center text-red-600 mb-4">{error}</p>}

      {/* Video Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
        {videos.map((video) => (
          <VideoCard key={video.id || video._id} video={video} />
        ))}
      </div>
      {/* Pagination Controls */}
      <div className="flex justify-center items-center gap-4 mb-8 mt-8">
        <button
          onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
          disabled={page === 1}
          className="bg-gray-800 text-white px-5 py-2 rounded-lg disabled:opacity-40"
        >
          ⬅ Prev
        </button>

        <span className="font-semibold text-lg">Page {page}</span>

        <button
          onClick={() => setPage((prev) => prev + 1)}
          disabled={!hasMore}
          className="bg-red-600 text-white px-5 py-2 rounded-lg disabled:opacity-40"
        >
          Next ➡
        </button>
      </div>
    </div>
  );
}

export default App;
