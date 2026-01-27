import video from "../../assets/video.mp4";

function VideoComponent() {
  return (
    <div>
      <h2>Video</h2>
      <video src={video} controls width="420" />
    </div>
  );
}

export default VideoComponent;
