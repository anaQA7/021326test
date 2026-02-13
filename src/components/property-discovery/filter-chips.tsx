"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

const filters = [
  { id: "beachfront", label: "Beachfront" },
  { id: "pool", label: "Pool" },
  { id: "wifi", label: "WiFi" },
  { id: "kitchen", label: "Kitchen" },
  { id: "ac", label: "Air conditioning" },
  { id: "parking", label: "Free parking" },
  { id: "pets", label: "Pet friendly" },
  { id: "family", label: "Family friendly" },
];

interface FilterChipsProps {
  onFilterChange?: (activeFilters: string[]) => void;
}

export function FilterChips({ onFilterChange }: FilterChipsProps) {
  const [activeFilters, setActiveFilters] = useState<string[]>([]);

  const toggleFilter = (filterId: string) => {
    const newFilters = activeFilters.includes(filterId)
      ? activeFilters.filter((id) => id !== filterId)
      : [...activeFilters, filterId];
    
    setActiveFilters(newFilters);
    onFilterChange?.(newFilters);
  };

  return (
    <div className="w-full overflow-x-auto px-6 pb-6 scrollbar-hide">
      <div className="flex gap-2 min-w-max">
        {filters.map((filter) => {
          const isActive = activeFilters.includes(filter.id);
          return (
            <button
              key={filter.id}
              onClick={() => toggleFilter(filter.id)}
              className={cn(
                "px-5 py-3 rounded-full text-sm font-medium transition-smooth",
                "border border-[#EBEBEB]",
                isActive
                  ? "bg-[#FF5A5F] text-white border-[#FF5A5F] shadow-[0_0_12px_rgba(255,90,95,0.3)] scale-105"
                  : "bg-white text-[#222222] hover:border-[#222222] hover:shadow-md"
              )}
            >
              {filter.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
