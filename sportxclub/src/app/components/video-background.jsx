import { useEffect, useRef } from "react";

export function VideoBackground({ opacity = 0.4 }) {
  const videoRef = useRef(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch((error) => {
        console.log("Video autoplay prevented:", error);
      });
    }
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Video Element */}
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-1/2 left-1/2 min-w-full min-h-full w-auto h-auto -translate-x-1/2 -translate-y-1/2 object-cover"
      >
        {/* Using a sports-themed video URL - in production, host your own video */}
        <source
          src="https://assets.mixkit.co/videos/preview/mixkit-soccer-ball-on-a-field-2072-large.mp4"
          type="video/mp4"
        />
      </video>

      {/* Dark Overlay for readability */}
      <div
        className="absolute inset-0 bg-black"
        style={{ opacity }}
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black" />
    </div>
  );
}
