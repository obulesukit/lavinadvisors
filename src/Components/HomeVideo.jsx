import React, { useEffect, useRef } from "react";

const HomeVideo = () => {
  const videoRef = useRef(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 0.5; // 0.5 = half speed, 0.7 = slightly slow, 1.0 = normal
    }
  }, []);

  return (
    <section className="home-video-section">
      {/* Background Video */}
      <video
        ref={videoRef}
        className="home-bg-video"
        autoPlay
        loop
        muted
        playsInline
        poster="/images/video-poster.jpg"
      >
        <source src="/video/livin-advisor-video.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Dark Overlay for Text Readability */}
      <div className="home-video-overlay"></div>

      {/* Foreground Content */}
      <div className="home-video-content container text-center text-white">
        <h4 className="text-center"> Welcome to</h4>
        <h1 className="display-4 fw-bold mb-3">Lavin Advisors</h1>
        <h1 className="about-headline text-white"
          style={{
            textAlign: "justify",
            fontSize: "clamp(32px, 2.5vw, 30px)",
            letterSpacing: "-0.02em",
            lineHeight: "1.2",
          }}
        >
           Your Trusted Partner  
          <span className="about-highlight">  Accounting, Taxation, Auditing, Financial Consulting, IT Solutions and{" "} Digital Marketing</span> firm
          committed to helping businesses achieve financial excellence through
          practical expertise and reliable solutions.
        </h1>
        <br />
        <a href="/contact-us" className="dn-btn">
          Contact Us
        </a> &ensp; | &ensp;
        <a href="/about-us" className="dn-btn">
          About US
        </a>
      </div>
    </section>
  );
};

export default HomeVideo;