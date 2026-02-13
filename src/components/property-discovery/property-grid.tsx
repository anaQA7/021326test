"use client";

import { useState, useEffect } from "react";
import { PropertyCard, Property } from "./property-card";
import { QuickPreviewModal } from "./quick-preview-modal";

interface PropertyGridProps {
  properties: Property[];
  activeFilters?: string[];
}

export function PropertyGrid({ properties, activeFilters = [] }: PropertyGridProps) {
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [visibleProperties, setVisibleProperties] = useState<Property[]>([]);
  const [displayCount, setDisplayCount] = useState(12);

  useEffect(() => {
    // Filter properties based on active filters
    // For demo purposes, just show all properties
    setVisibleProperties(properties.slice(0, displayCount));
  }, [properties, displayCount, activeFilters]);

  useEffect(() => {
    // Infinite scroll
    const handleScroll = () => {
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 500
      ) {
        if (displayCount < properties.length) {
          setDisplayCount((prev) => Math.min(prev + 6, properties.length));
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [displayCount, properties.length]);

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 px-6 pb-20">
        {visibleProperties.map((property, index) => (
          <PropertyCard
            key={property.id}
            property={property}
            index={index}
            onClick={() => setSelectedProperty(property)}
          />
        ))}
      </div>

      {/* Loading More Skeleton */}
      {displayCount < properties.length && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 px-6 pb-20">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="animate-pulse">
              <div className="aspect-square bg-gray-200 rounded-xl mb-3" />
              <div className="space-y-2">
                <div className="h-4 bg-gray-200 rounded w-3/4" />
                <div className="h-3 bg-gray-200 rounded w-1/2" />
                <div className="h-4 bg-gray-200 rounded w-1/3" />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Quick Preview Modal */}
      {selectedProperty && (
        <QuickPreviewModal
          property={selectedProperty}
          onClose={() => setSelectedProperty(null)}
        />
      )}
    </>
  );
}
