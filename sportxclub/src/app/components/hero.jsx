import sportXClubVideo from "../../assets/sc.mp4";

export function Hero() {
  return (
    <section id="home" className="relative w-full min-h-svh overflow-hidden bg-black">
      <div className="absolute inset-0 w-full h-full flex items-center justify-center">
        <video
          className="w-full h-full pointer-events-none object-contain xl:object-cover object-center"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          onError={(e) => {
            console.error('Video failed to load:', e);
          }}
        >
          <source src={sportXClubVideo} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>
    </section>
  );
}
