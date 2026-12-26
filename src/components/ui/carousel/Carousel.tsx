import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import Styles from "./CarouselStyles.module.css";

interface ProjectCarouselProps {
  images: {
    src: string;
    alt?: string;
  }[];
  title: string;
}

const Carousel = ({ images, title }: ProjectCarouselProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const previous = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const next = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  if (!images.length) return null;

  return (
    <div className={Styles.carousel}>
      <img
        src={images[currentIndex].src}
        alt={images[currentIndex].alt || title}
      />

      {images.length > 1 && (
        <>
          <button
            type="button"
            onClick={previous}
            className={`${Styles.arrow} ${Styles.previous}`}
            aria-label="Previous image"
          >
            <ChevronLeft />
          </button>

          <button
            type="button"
            onClick={next}
            className={`${Styles.arrow} ${Styles.next}`}
            aria-label="Next image"
          >
            <ChevronRight />
          </button>
        </>
      )}
    </div>
  );
};

export { Carousel };
