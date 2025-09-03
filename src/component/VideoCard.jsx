function VideoCard({ video }) {
  console.log("Thumbnail URL:", video.thumbnail);
  return (
    <div className="video-card">
      <img src={video.thumbnail} alt={video.title} />
      <h4>{video.title}</h4>
      <p>{video.channel}</p>
      <p>{video.views} views • {video.publishedAt}</p>
      <p>Duration: {video.duration}</p>
    </div>
  );
}
export default VideoCard;