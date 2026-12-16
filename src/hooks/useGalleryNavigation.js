import { useCallback, useEffect } from 'react';

export function useGalleryNavigation({ isOpen, itemCount, currentIndex, onChangeIndex, onClose }) {
  const handlePrev = useCallback(() => {
    if (!itemCount) return;
    onChangeIndex((currentIndex - 1 + itemCount) % itemCount);
  }, [currentIndex, itemCount, onChangeIndex]);

  const handleNext = useCallback(() => {
    if (!itemCount) return;
    onChangeIndex((currentIndex + 1) % itemCount);
  }, [currentIndex, itemCount, onChangeIndex]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        handlePrev();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        handleNext();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, handlePrev, handleNext, onClose]);

  return { handlePrev, handleNext };
}
