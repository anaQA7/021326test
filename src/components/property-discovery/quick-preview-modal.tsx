"use client";

import { X, Star, Users, BedDouble, Wifi, Car } from "lucide-react";
import { Property } from "./property-card";
import Image from "next/image";
import { useState } from "react";

interface QuickPreviewModalProps {
  property: Property;
  onClose: () => void;
}

export function QuickPreviewModal({ property, onClose }: QuickPreviewModalProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  return (
    <div 
      className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 animate-fade-in"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 bg-white rounded-full p-2 shadow-lg hover:shadow-xl transition-smooth z-10"
        >
          <X className="w-5 h-5 text-[#222222]" />
        </button>

        {/* Image Gallery */}
        <div className="relative">
          <div className="grid grid-cols-2 gap-2 p-2">
            {property.images.slice(0, 4).map((image, idx) => (
              <div
                key={idx}
                className={cn(
                  "relative overflow-hidden rounded-lg",
                  idx === 0 ? "col-span-2 aspect-[16/9]" : "aspect-square"
                )}
              >
                <Image
                  src={image}
                  alt={`${property.name} - ${idx + 1}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="p-8 space-y-6">
          {/* Header */}
          <div>
            <div className="flex items-start justify-between mb-2">
              <h2 className="font-fraunces text-3xl font-bold text-[#222222]">
                {property.name}
              </h2>
              <div className="flex items-center gap-1.5 bg-[#FAF8F5] px-3 py-1.5 rounded-full">
                <Star className="w-4 h-4 fill-[#222222] text-[#222222]" />
                <span className="font-grotesk font-bold text-[#222222]">
                  {property.rating}
                </span>
                <span className="text-sm text-[#717171]">
                  ({property.reviewCount} reviews)
                </span>
              </div>
            </div>
            <p className="text-[#717171] text-lg">{property.location}</p>
          </div>

          {/* Divider */}
          <div className="border-t border-[#EBEBEB]" />

          {/* Features */}
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center gap-3">
              <div className="bg-[#FAF8F5] p-3 rounded-full">
                <Users className="w-5 h-5 text-[#222222]" />
              </div>
              <div>
                <p className="font-semibold text-[#222222]">4-6 guests</p>
                <p className="text-sm text-[#717171]">Spacious accommodation</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="bg-[#FAF8F5] p-3 rounded-full">
                <BedDouble className="w-5 h-5 text-[#222222]" />
              </div>
              <div>
                <p className="font-semibold text-[#222222]">3 bedrooms</p>
                <p className="text-sm text-[#717171]">Comfortable sleeping</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="bg-[#FAF8F5] p-3 rounded-full">
                <Wifi className="w-5 h-5 text-[#222222]" />
              </div>
              <div>
                <p className="font-semibold text-[#222222]">Fast WiFi</p>
                <p className="text-sm text-[#717171]">Work remotely</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="bg-[#FAF8F5] p-3 rounded-full">
                <Car className="w-5 h-5 text-[#222222]" />
              </div>
              <div>
                <p className="font-semibold text-[#222222]">Free parking</p>
                <p className="text-sm text-[#717171]">On premises</p>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-[#EBEBEB]" />

          {/* Description */}
          <div>
            <h3 className="font-fraunces text-xl font-semibold text-[#222222] mb-3">
              About this space
            </h3>
            <p className="text-[#717171] leading-relaxed">
              Experience luxury and comfort in this stunning property. Featuring modern amenities, 
              breathtaking views, and an ideal location, this space offers everything you need for 
              an unforgettable stay. Perfect for families, groups, or romantic getaways.
            </p>
          </div>

          {/* Divider */}
          <div className="border-t border-[#EBEBEB]" />

          {/* Price & CTA */}
          <div className="flex items-center justify-between pt-2">
            <div>
              <div className="flex items-baseline gap-2">
                <span className="font-grotesk text-3xl font-bold text-[#222222]">
                  ${property.price}
                </span>
                <span className="text-lg text-[#717171]">per night</span>
              </div>
              <p className="text-sm text-[#717171] mt-1">
                Plus taxes and fees
              </p>
            </div>
            <button className="bg-[#FF5A5F] hover:bg-[#FF5A5F]/90 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-smooth shadow-lg hover:shadow-xl">
              Reserve Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(' ');
}
