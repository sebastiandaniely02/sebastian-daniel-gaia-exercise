import { useState, useEffect, useRef } from 'react';

// Requirement 1: the "array of images" we will display.
// picsum.photos gives free sample photos (needs internet).
const images = [
  { id: 1, src: 'https://picsum.photos/id/1015/800/500', title: 'Landscape 1' },
  { id: 2, src: 'https://picsum.photos/id/1016/800/500', title: 'Landscape 2' },
  { id: 3, src: 'https://picsum.photos/id/1018/800/500', title: 'Landscape 3' },
  { id: 4, src: 'https://picsum.photos/id/1036/800/500', title: 'Landscape 4' },
  { id: 5, src: 'https://picsum.photos/id/1043/800/500', title: 'Landscape 5' },
];

function ImageGallery() {
  // STATE: which image is showing, and is fullscreen open?
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // REF: lets us grab the real <div> so we can focus it.
  const galleryRef = useRef(null);

  // Keyboard events only go to the element that has FOCUS.
  // So when the gallery first appears, we give it focus.
  useEffect(() => {
    galleryRef.current.focus();
  }, []);

  // Requirements 2, 3, 4: one keyboard event handler for all keys.
  const handleKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      // % (modulo) wraps around: after the last image, go back to 0
      setCurrentIndex(prev => (prev + 1) % images.length);
    } else if (e.key === 'ArrowLeft') {
      // + images.length stops the number going negative
      setCurrentIndex(prev => (prev - 1 + images.length) % images.length);
    } else if (e.key === ' ') {
      e.preventDefault(); // stop the browser's default: Space scrolls the page
      setIsFullscreen(prev => !prev); // toggle: true -> false, false -> true
    } else if (e.key === 'Escape') {
      setIsFullscreen(false);
    }
  };

  const currentImage = images[currentIndex];

  return (
    <div
      ref={galleryRef}
      tabIndex={0}              // makes a <div> focusable, so it can receive key events
      onKeyDown={handleKeyDown} // the SyntheticEvent listener
      style={{ outline: 'none', textAlign: 'center', padding: 16 }}
    >
      <h3>Image Gallery</h3>
      <p>← → navigate &nbsp;•&nbsp; Space toggle fullscreen &nbsp;•&nbsp; Esc close</p>

      {/* Main image - clicking it also opens fullscreen */}
      <img
        src={currentImage.src}
        alt={currentImage.title}
        onClick={() => setIsFullscreen(true)}
        style={{ width: '100%', maxWidth: 600, borderRadius: 8, cursor: 'zoom-in' }}
      />
      <p>
        {currentIndex + 1} / {images.length} — {currentImage.title}
      </p>

      {/* Requirement 5: click a thumbnail to select it */}
      <div style={{ display: 'flex', gap: 8, justifyContent: 'center', flexWrap: 'wrap' }}>
        {images.map((img, index) => (
          <img
            key={img.id}
            src={img.src}
            alt={img.title}
            onClick={() => setCurrentIndex(index)} // pattern 3: inline arrow with a parameter
            style={{
              width: 80,
              height: 50,
              objectFit: 'cover',
              cursor: 'pointer',
              borderRadius: 4,
              border: index === currentIndex ? '3px solid #007bff' : '3px solid transparent',
            }}
          />
        ))}
      </div>

      {/* Fullscreen overlay - only rendered when isFullscreen is true */}
      {isFullscreen && (
        <div
          onClick={() => setIsFullscreen(false)} // click the dark background to close
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0, 0, 0, 0.9)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
          }}
        >
          <img
            src={currentImage.src}
            alt={currentImage.title}
            onClick={(e) => e.stopPropagation()} // clicking the photo itself should NOT close
            style={{ maxWidth: '90%', maxHeight: '90%' }}
          />
        </div>
      )}
    </div>
  );
}

export default ImageGallery;