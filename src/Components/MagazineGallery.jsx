import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
 

const galleryItems = [
  {
    id: 1,
    type: 'magazine',
    title: 'Passion',
    subtitle: '1611 Issue',
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 2,
    type: 'hero',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 3,
    type: 'hero',
    image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 4,
    type: 'hero',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 5,
    type: 'hero',
    image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 6,
    type: 'hero',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 7,
    type: 'hero',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 8,
    type: 'hero',
    image: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 9,
    type: 'hero',
    image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 10,
    type: 'hero',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=80',
  },
];

const MagazineGallery = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentItem = galleryItems[activeIndex];

  return (
    <div className="gallery-container position-relative w-100 vh-100 overflow-hidden bg-dark">
      {/* Main Feature View */}
      <div className="main-display w-100 h-100 position-relative d-flex align-items-center justify-content-center">
        {currentItem.type === 'magazine' ? (
          <div className="magazine-stack-wrapper animate-fade-in">
            <div className="magazine-cover shadow-lg position-relative rounded overflow-hidden">
              <img
                src={currentItem.image}
                alt="Magazine Cover"
                className="img-fluid w-100 object-fit-cover"
              />
            </div>
          </div>
        ) : (
          <div className="hero-image-wrapper w-100 h-100 position-absolute top-0 start-0 animate-zoom-in">
            <img
              src={currentItem.image}
              alt="Active Showcase"
              className="w-100 h-100 object-fit-cover"
            />
          </div>
        )}
      </div>

      {/* Bottom Thumbnail Switcher */}
      <div className="thumbnail-bar position-absolute bottom-0 start-50 translate-middle-x pb-4 w-100 px-3 z-3">
        <div className="d-flex justify-content-center align-items-center gap-2 overflow-x-auto py-2 scrollbar-none">
          {galleryItems.map((item, index) => (
            <div
              key={item.id}
              onClick={() => setActiveIndex(index)}
              className={`thumbnail-item rounded overflow-hidden cursor-pointer transition-all ${
                activeIndex === index ? 'active-thumb border border-2 border-white' : 'opacity-50'
              }`}
            >
              <img
                src={item.image}
                alt={`Thumbnail ${index}`}
                className="object-fit-cover w-100 h-100"
              />
            </div>
          ))}
          <div className="text-white-50 small ms-2 ps-2 border-start border-secondary d-none d-md-block">
            Beauty
          </div>
        </div>
      </div>
    </div>
  );
};

export default MagazineGallery;