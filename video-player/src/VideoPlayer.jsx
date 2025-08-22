import React, { useRef } from 'react';

const VideoPlayer = () => {
  const videoRef = useRef(null);
  const videoSelectRef = useRef(null);

  const handlePlay = () => {
    videoRef.current?.play();
  };

  const handlePause = () => {
    videoRef.current?.pause();
  };

  const handleRewind = () => {
    if (videoRef.current) {
      videoRef.current.currentTime = Math.max(0, videoRef.current.currentTime - 5);
    }
  };

  const handleForward = () => {
    if (videoRef.current) {
      videoRef.current.currentTime = Math.min(videoRef.current.duration, videoRef.current.currentTime + 5);
    }
  };

  const handleFullscreen = () => {
    if (videoRef.current) {
      if (videoRef.current.requestFullscreen) {
        videoRef.current.requestFullscreen();
      } else if (videoRef.current.webkitRequestFullscreen) {
        videoRef.current.webkitRequestFullscreen();
      } else if (videoRef.current.msRequestFullscreen) {
        videoRef.current.msRequestFullscreen();
      }
    }
  };

  const handleVideoChange = () => {
    const selectedVideo = videoSelectRef.current.value;
    if (videoRef.current) {
      videoRef.current.src = selectedVideo;
      videoRef.current.load();
      videoRef.current.play();
    }
  };

  return (
    <div style={{ textAlign: 'center' }}>
      <h2>🎥 Custom Video Player</h2>

      <video
        ref={videoRef}
        width="640"
        height="360"
        controls
        src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
      />

      <div style={{ marginTop: '10px' }}>
        <button onClick={handlePlay}>▶️ Play</button>
        <button onClick={handlePause}>⏸️ Pause</button>
        <button onClick={handleRewind}>⏪ Rewind 5s</button>
        <button onClick={handleForward}>⏩ Forward 5s</button>
        <button onClick={handleFullscreen}> Fullscreen</button>
      </div>

      <div style={{ marginTop: '20px' }}>
        <label htmlFor="videoSelect">🎞️ Choose a video: </label>
        <select ref={videoSelectRef} onChange={handleVideoChange}>
          <option value="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4">
            Big Buck Bunny (Online)
          </option>
          <option value="./assets/Video1.mp4">cannot upload on Git</option>
          <option value="./assets/Video2.mp4">for usage put 3 videos in public/assets</option>
          <option value="./assets/Video3.mp4">cannot upload on Git</option>
        </select>
      </div>
    </div>
  );
};

export default VideoPlayer;
