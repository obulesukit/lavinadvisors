import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
 

const showcaseItems = [
  {
    id: 1,
    type: 'magazine',
    title: 'Passion',
    issue: '1611 Issue',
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
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 5,
    type: 'hero',
    image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 6,
    type: 'hero',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1200&q=80',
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
  }
];

const MagazineShowcase = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentItem = showcaseItems[activeIndex];

  return (
    <div className="showcase-container position-relative w-100 vh-100 overflow-hidden bg-secondary d-flex flex-column justify-content-between">
      
      {/* Main Display Area */}
      <div className="main-viewport flex-grow-1 position-relative d-flex align-items-center justify-content-center">
        {currentItem.type === 'magazine' ? (
          /* Realistic 3D Magazine Stack Layout */
          <div className="magazine-stack-container animate-fade-in position-relative">
            <div className="magazine-layer layer-3"></div>
            <div className="magazine-layer layer-2"></div>
            <div className="magazine-layer layer-1"></div>
            <div className="magazine-top-cover shadow-lg position-relative rounded overflow-hidden">
              <img
                src={currentItem.image}
                alt="Magazine Cover"
                className="w-100 h-100 object-fit-cover"
              />
            </div>
          </div>
        ) : (
          /* Fullscreen Hero/Portrait View */
          <div className="hero-viewport position-absolute top-0 start-0 w-100 h-100 animate-fade-in">
            <img
              src={currentItem.image}
              alt="Showcase Visual"
              className="w-100 h-100 object-fit-cover"
            />
          </div>
        )}
      </div>

      {/* Bottom Thumbnail Navigation Bar */}
      <div className="thumbnail-navigation position-absolute bottom-0 start-0 w-100 pb-4 px-3 z-3">
        <div className="d-flex justify-content-center align-items-center gap-2 overflow-x-auto py-2 scrollbar-none">
          {showcaseItems.map((item, index) => (
            <div
              key={item.id}
              onClick={() => setActiveIndex(index)}
              className={`thumbnail-box rounded overflow-hidden cursor-pointer transition-all ${
                activeIndex === index ? 'active-thumbnail border border-2 border-white' : 'opacity-50'
              }`}
            >
              <img
                src={item.image}
                alt={`Thumb ${index}`}
                className="w-100 h-100 object-fit-cover"
              />
            </div>
          ))}
          <div className="text-white-50 small ms-3 ps-2 border-start border-secondary d-none d-md-block">
            Beauty
          </div>
        </div>
      </div>
    </div>
  );
};

export default MagazineShowcase;