"use client";

import { useState } from "react";
import { Heart, Star, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import Image from "next/image";

export interface Property {
  id: string;
  name: string;
  location: string;
  rating: number;
  reviewCount: number;
  price: number;
  images: string[];
  featured?: boolean;
}

interface PropertyCardProps {
  property: Property;
  onClick?: () => void;
  index?: number;
}

export function PropertyCard({ property, onClick, index = 0 }: PropertyCardProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isImageHovered, setIsImageHovered] = useState(false);

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => 
      prev === property.images.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => 
      prev === 0 ? property.images.length - 1 : prev - 1
    );
  };

  const toggleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsWishlisted(!isWishlisted);
  };

  return (
    <div
      className="group cursor-pointer animate-slide-up"
      style={{
        animationDelay: `${index * 50}ms`,
        animationFillMode: "backwards"
      }}
      onClick={onClick}
    >
      {/* Image Container */}
      <div
        className="relative aspect-square overflow-hidden rounded-xl mb-3 bg-gray-100"
        onMouseEnter={() => setIsImageHovered(true)}
        onMouseLeave={() => setIsImageHovered(false)}
      >
        {/* Image */}
        <div className="relative w-full h-full transition-smooth group-hover:scale-105">
          <Image
            src={property.images[currentImageIndex]}
            alt={property.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>

        {/* Navigation Arrows */}
        {isImageHovered && property.images.length > 1 && (
          <>
            <button
              onClick={prevImage}
              className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white rounded-full p-2 shadow-lg transition-smooth z-10"
            >
              <ChevronLeft className="w-4 h-4 text-[#222222]" />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white rounded-full p-2 shadow-lg transition-smooth z-10"
            >
              <ChevronRight className="w-4 h-4 text-[#222222]" />
            </button>
          </>
        )}

        {/* Wishlist Button */}
        <button
          onClick={toggleWishlist}
          className="absolute top-3 right-3 z-10 transition-smooth"
        >
          <Heart
            className={cn(
              "w-6 h-6 transition-smooth",
              isWishlisted 
                ? "fill-[#FF5A5F] text-[#FF5A5F] animate-bounce-heart" 
                : "fill-white/70 text-white stroke-[2px]"
            )}
          />
        </button>

        {/* Image Dots */}
        {property.images.length > 1 && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
            {property.images.map((_, idx) => (
              <div
                key={idx}
                className={cn(
                  "w-1.5 h-1.5 rounded-full transition-smooth",
                  idx === currentImageIndex
                    ? "bg-white w-2 h-2"
                    : "bg-white/60"
                )}
              />
            ))}
          </div>
        )}
      </div>

      {/* Property Info */}
      <div className="space-y-1">
        {/* Location & Rating */}
        <div className="flex items-start justify-between">
          <h3 className="font-fraunces font-semibold text-base text-[#222222] line-clamp-1">
            {property.location}
          </h3>
          <div className="flex items-center gap-1 flex-shrink-0">
            <Star className="w-4 h-4 fill-[#222222] text-[#222222]" />
            <span className="font-grotesk text-sm font-medium text-[#222222]">
              {property.rating}
            </span>
          </div>
        </div>

        {/* Name */}
        <p className="text-sm text-[#717171] line-clamp-1">
          {property.name}
        </p>

        {/* Price */}
        <div className="flex items-baseline gap-1 pt-1">
          <span className="font-grotesk font-bold text-[#222222]">
            ${property.price}
          </span>
          <span className="text-sm text-[#717171]">night</span>
        </div>
      </div>
    </div>
  );
}
