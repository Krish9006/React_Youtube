import React, { useEffect, useState } from "react";
import videosData from "../data/Video";
import VideoCard from "./VideoCard";
import ShimmerCard from "./ShimmerUI";

function VideoList() {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setVideos(videosData);
      setLoading(false);
    }, 2000); 
  }, []);

  if (loading) {
    return (
      <div className="video-list-grid">
        {Array(20)
          .fill(0)
          .map((_, idx) => (
            <ShimmerCard key={idx} />
          ))}
      </div>
    );
  }

  return (
    <div className="video-list-grid">
      {videos.map((video) => (
        <VideoCard key={video.id} video={video} />
      ))}
    </div>
  );
}

export default VideoList;
