import React from "react";

const VideoBackground = ({ className }) => {
  return (
    <div className="video-background">
      <video
        className={className}
        autoPlay
        loop
        muted
        playsInline
        preload="none"
        aria-hidden="true"
        tabIndex="-1"
        width="100%"
        height="100%"
      >
        <source
          src="https://res.cloudinary.com/daesz5k6b/video/upload/v1699797976/pwgvvms4yjtqvo1t7anj.mp4"
          type="video/mp4"
        />
      </video>
    </div>
  );
};

export default VideoBackground;
