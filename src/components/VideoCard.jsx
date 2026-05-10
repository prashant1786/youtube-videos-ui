function VideoCard({ video }) {
  // FreeAPI wraps YouTube data inside an `items` object
  const snippet = video.items?.snippet || video.snippet;
  const statistics = video.items?.statistics || video.statistics;

  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition duration-300">
      {/* Thumbnail */}
      <img
        src={snippet.thumbnails.high.url}
        alt={snippet.title}
        className="w-full h-52 object-cover"
      />

      {/* Content */}
      <div className="p-4">
        {/* Title */}
        <h2 className="font-semibold text-lg line-clamp-2 mb-2">
          {snippet.title}
        </h2>

        {/* Channel Name */}
        <p className="text-gray-600 text-sm mb-1">{snippet.channelTitle}</p>

        {/* Views */}
        <p className="text-gray-500 text-sm">
          {Number(statistics?.viewCount || 0).toLocaleString()} views
        </p>
      </div>
    </div>
  );
}

export default VideoCard;
