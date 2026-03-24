'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function Gallery() {
  const router = useRouter();
  const [images, setImages] = useState([]);
  const [selectedImage, setSelectedImage] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const imageFiles = [
      'photo1.jpg', 'photo2.jpg', 'photo3.jpg', 'photo4.jpg',
      'photo5.jpg', 'photo6.jpg', 'photo7.jpg', 'photo8.jpg'
    ];
    setImages(imageFiles);
    setLoading(false);
  }, []);

  const openModal = (image) => {
    setSelectedImage(image);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  const goBack = () => {
    router.push('/');
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-content">
          <h1 className="enter-text">HAYDEN'S WEINER</h1>
          <p className="subtitle">Loading the good boy...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="gallery-container">
      <header className="gallery-header">
        <button className="back-button" onClick={goBack}>
          ← BACK
        </button>
        <h1 className="gallery-title">Hayden&apos;s Weiner</h1>
        <div className="dog-subtitle">The Legendary 17 Inch Long Hairy Weiner</div>
      </header>
      
      <div className="gallery-grid">
        {images.map((image, index) => (
          <div key={index} className="gallery-item">
            <img
              src={`/images/${image}`}
              alt={`Hayden&apos;s Weiner ${index + 1}`}
              className="gallery-image"
              onClick={() => openModal(`/images/${image}`)}
            />
            <div className="gallery-overlay">
              <div className="overlay-number">{index + 1}</div>
              <div className="overlay-text">View Photo</div>
            </div>
          </div>
        ))}
      </div>

      {selectedImage && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <img
              src={selectedImage}
              alt="Hayden&apos;s Weiner - Full size"
              className="modal-image"
            />
            <button className="close-modal" onClick={closeModal}>
              ×
            </button>
          </div>
        </div>
      )}
    </div>
  );
}