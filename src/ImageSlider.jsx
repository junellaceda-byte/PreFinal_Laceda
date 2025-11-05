import React, { useEffect, useState } from "react";
import "./ImageSlider.css";

function ImageSlider({ images }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [images.length]);

  if (!images || images.length === 0) return <p>No images found.</p>;

  return (
    <div className="slider-wrapper">
      <div
        className="slider-container"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {images.map((src, i) => (
          <div key={i} className="slide">
            <div className="image-frame">
              <img src={src} alt={`slide-${i}`} />
            </div>
          </div>
        ))}
      </div>

      <div className="slider-dots">
        {images.map((_, i) => (
          <span
            key={i}
            className={`dot ${index === i ? "active" : ""}`}
            onClick={() => setIndex(i)}
          ></span>
        ))}
      </div>
    </div>
  );
}

export default ImageSlider;
