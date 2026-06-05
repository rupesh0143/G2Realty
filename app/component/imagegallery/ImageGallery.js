"use client";

import React, { useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import Thumbnails from "yet-another-react-lightbox/plugins/thumbnails";
import "yet-another-react-lightbox/styles.css";
import "yet-another-react-lightbox/plugins/thumbnails.css";
import Image from "next/image";

const images = [
  {
    src: "/images/properties/g1.jpg",
    thumbnail: "/images/properties/g1.jpg",
    alt: "Property 1",
  },
  {
    src: "/images/properties/g2.jpg",
    thumbnail: "/images/properties/g2.jpg",
    alt: "Property 2",
  },
  {
    src: "/images/properties/g3.jpg",
    thumbnail: "/images/properties/g3.jpg",
    alt: "Property 3",
  },
  {
    src: "/images/properties/g4.jpg",
    thumbnail: "/images/properties/g4.jpg",
    alt: "Property 4",
  },
  {
    src: "/images/properties/g5.jpg",
    thumbnail: "/images/properties/g5.jpg",
    alt: "Property 5",
  },
  {
    src: "/images/properties/g6.jpg",
    thumbnail: "/images/properties/g6.jpg",
    alt: "Property 6",
  },
  {
    src: "/images/properties/g7.jpg",
    thumbnail: "/images/properties/g7.jpg",
    alt: "Property 7",
  },
  {
    src: "/images/properties/g8.jpg",
    thumbnail: "/images/properties/g8.jpg",
    alt: "Property 8",
  },
  {
    src: "/images/properties/g9.jpg",
    thumbnail: "/images/properties/g9.jpg",
    alt: "Property 9",
  },
  {
    src: "/images/properties/g10.jpg",
    thumbnail: "/images/properties/g10.jpg",
    alt: "Property 10",
  },
  {
    src: "/images/properties/g11.jpg",
    thumbnail: "/images/properties/g11.jpg",
    alt: "Property 11",
  },
  {
    src: "/images/properties/g12.jpg",
    thumbnail: "/images/properties/g12.jpg",
    alt: "Property 12",
  },
  {
    src: "/images/properties/g13.jpg",
    thumbnail: "/images/properties/g13.jpg",
    alt: "Property 13",
  },
  {
    src: "/images/properties/g14.jpg",
    thumbnail: "/images/properties/g14.jpg",
    alt: "Property 14",
  },
  {
    src: "/images/properties/g15.jpg",
    thumbnail: "/images/properties/g15.jpg",
    alt: "Property 15",
  },
  {
    src: "/images/properties/g16.jpg",
    thumbnail: "/images/properties/g16.jpg",
    alt: "Property 16",
  },
  {
    src: "/images/properties/g17.jpg",
    thumbnail: "/images/properties/g17.jpg",
    alt: "Property 17",
  },
  {
    src: "/images/properties/g18.jpg",
    thumbnail: "/images/properties/g18.jpg",
    alt: "Property 18",
  },
  {
    src: "/images/properties/g19.jpg",
    thumbnail: "/images/properties/g19.jpg",
    alt: "Property 19",
  },
  {
    src: "/images/properties/g20.jpg",
    thumbnail: "/images/properties/g20.jpg",
    alt: "Property 20",
  },
  {
    src: "/images/properties/g21.jpg",
    thumbnail: "/images/properties/g21.jpg",
    alt: "Property 21",
  },
  {
    src: "/images/properties/g22.jpg",
    thumbnail: "/images/properties/g22.jpg",
    alt: "Property 22",
  },
  {
    src: "/images/properties/g23.jpg",
    thumbnail: "/images/properties/g23.jpg",
    alt: "Property 23",
  },
  {
    src: "/images/properties/g24.jpg",
    thumbnail: "/images/properties/g24.jpg",
    alt: "Property 24",
  },
  {
    src: "/images/properties/g25.jpg",
    thumbnail: "/images/properties/g25.jpg",
    alt: "Property 25",
  },
  {
    src: "/images/properties/g26.jpg",
    thumbnail: "/images/properties/g26.jpg",
    alt: "Property 26",
  },
  {
    src: "/images/properties/g27.jpg",
    thumbnail: "/images/properties/g27.jpg",
    alt: "Property 27",
  },
  {
    src: "/images/properties/g28.jpg",
    thumbnail: "/images/properties/g28.jpg",
    alt: "Property 28",
  },
  {
    src: "/images/properties/g29.jpg",
    thumbnail: "/images/properties/g29.jpg",
    alt: "Property 29",
  },
  {
    src: "/images/properties/g30.jpg",
    thumbnail: "/images/properties/g30.jpg",
    alt: "Property 30",
  },
  {
    src: "/images/properties/g31.jpg",
    thumbnail: "/images/properties/g31.jpg",
    alt: "Property 31",
  },
  {
    src: "/images/properties/g32.jpg",
    thumbnail: "/images/properties/g32.jpg",
    alt: "Property 32",
  },
  {
    src: "/images/properties/g33.jpg",
    thumbnail: "/images/properties/g33.jpg",
    alt: "Property 33",
  },
  {
    src: "/images/properties/g34.jpg",
    thumbnail: "/images/properties/g34.jpg",
    alt: "Property 34",
  },
  {
    src: "/images/properties/g35.jpg",
    thumbnail: "/images/properties/g35.jpg",
    alt: "Property 35",
  },
  {
    src: "/images/properties/g36.jpg",
    thumbnail: "/images/properties/g36.jpg",
    alt: "Property 36",
  },
  {
    src: "/images/properties/g37.jpg",
    thumbnail: "/images/properties/g37.jpg",
    alt: "Property 37",
  },
  {
    src: "/images/properties/g38.jpg",
    thumbnail: "/images/properties/g38.jpg",
    alt: "Property 38",
  },
  {
    src: "/images/properties/g39.jpg",
    thumbnail: "/images/properties/g39.jpg",
    alt: "Property 39",
  },
  {
    src: "/images/properties/g40.jpg",
    thumbnail: "/images/properties/g40.jpg",
    alt: "Property 40",
  },
  {
    src: "/images/properties/g41.jpg",
    thumbnail: "/images/properties/g41.jpg",
    alt: "Property 41",
  },
  {
    src: "/images/properties/g42.jpg",
    thumbnail: "/images/properties/g42.jpg",
    alt: "Property 42",
  },
  {
    src: "/images/properties/g43.jpg",
    thumbnail: "/images/properties/g43.jpg",
    alt: "Property 43",
  },
];

export default function ImageGallery() {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);

  const openLightbox = (i) => {
    setIndex(i);
    setOpen(true);
  };

  return (
    <div className="gallery">
      <div className="d-flex flex-wrap gap-3">
        {images.map((image, i) => (
          <Image
            key={i}
            src={image.thumbnail}
            alt={image.alt}
            style={{ cursor: "pointer" }}
            onClick={() => openLightbox(i)}
            width={200}
            height={180}
          />
        ))}
      </div>

      <Lightbox
        open={open}
        close={() => setOpen(false)}
        slides={images}
        index={index}
        plugins={[Thumbnails]}
      />
    </div>
  );
}
