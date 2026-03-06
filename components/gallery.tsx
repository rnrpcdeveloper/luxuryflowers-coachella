"use client";

import { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";

interface GalleryItem {
  id: string;
  type: "image" | "video";
  src: string;
  alt: string;
  title: string;
}

export function Gallery() {
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const galleryItems: GalleryItem[] = [
    {
      id: "1",
      type: "image",
      src: "/images/1.jpg",
      alt: "Red rose bouquet arrangement",
      title: "Romantic Rose Collection",
    },
    {
      id: "2",
      type: "image",
      src: "/images/4.jpg",
      alt: "Red rose bouquet arrangement",
      title: "Sunny Day Arrangement",
    },
    {
      id: "3",
      type: "video",
      src: "/videos/2.mp4",
      alt: "Flower arrangement video",
      title: "Garden Dream Bouquet",
    },
    {
      id: "4",
      type: "video",
      src: "/videos/1.mp4",
      alt: "Flower arrangement video",
      title: "Arrangement Showcase",
    },
    {
      id: "5",
      type: "image",
      src: "/images/3.jpg",
      alt: "Red rose bouquet arrangement",
      title: "Wedding Collection",
    },
    {
      id: "6",
      type: "video",
      src: "/videos/3.mp4",
      alt: "Flower arrangement video",
      title: "Tropical Paradise",
    },
    {
      id: "7",
      type: "video",
      src: "/videos/4.mp4",
      alt: "Flower arrangement video",
      title: "Purple Elegance",
    },
    {
      id: "8",
      type: "image",
      src: "/images/2.jpg",
      alt: "Mixed wildflower arrangement",
      title: "Wildflower Mix",
    },
  ];

  return (
    <section
      id="gallery"
      className="bg-white w-screen relative left-1/2 right-1/2 -mx-[50vw]"
    >
      <div className="py-20">
        {/* Section Header */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Our Gallery
          </h2>
          <div className="w-16 h-1 bg-accent mx-auto mb-4"></div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore our latest flower arrangements and creations. Each piece is
            crafted with passion and elegance.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 px-4 sm:px-6 lg:px-8">
          {galleryItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedItem(item)}
              className="group relative aspect-square rounded-lg overflow-hidden cursor-pointer bg-muted"
            >
              {/* Image/Video Thumbnail */}
              <div className="relative w-full h-full">
                {item.type === "video" ? (
                  <video
                    src={item.src}
                    muted
                    playsInline
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                ) : (
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-300"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                )}
              </div>

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-center justify-center">
                {item.type === "video" && (
                  <div className="bg-accent rounded-full p-3 transform group-hover:scale-110 transition-transform duration-300">
                    <Play className="w-6 h-6 text-white fill-white" />
                  </div>
                )}
              </div>

              {/* Title Overlay */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-white font-semibold text-sm">{item.title}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedItem && (
        <div
          className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="relative max-w-4xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedItem(null)}
              className="absolute -top-10 right-0 text-white hover:text-accent transition-colors text-2xl font-bold"
              aria-label="Close lightbox"
            >
              ✕
            </button>

            {/* Content */}
            <div className="relative bg-black rounded-lg overflow-hidden aspect-square">
              {selectedItem.type === "video" ? (
                <video
                  src={selectedItem.src}
                  controls
                  autoPlay
                  className="w-full h-full object-cover"
                />
              ) : (
                <Image
                  src={selectedItem.src}
                  alt={selectedItem.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 90vw"
                />
              )}
            </div>

            {/* Item Title */}
            <div className="text-center mt-4">
              <p className="text-white text-lg font-semibold">
                {selectedItem.title}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
