"use client";

import { useState } from "react";
import { HeroSearchBar } from "@/components/property-discovery/hero-search-bar";
import { FilterChips } from "@/components/property-discovery/filter-chips";
import { PropertyGrid } from "@/components/property-discovery/property-grid";
import { MapToggle } from "@/components/property-discovery/map-toggle";
import { mockProperties } from "@/lib/mock-data";

export default function Page() {
  const [activeFilters, setActiveFilters] = useState<string[]>([]);

  return (
    <div className="min-h-screen">
      {/* Hero Search Bar */}
      <HeroSearchBar />

      {/* Filter Chips */}
      <FilterChips onFilterChange={setActiveFilters} />

      {/* Property Grid */}
      <PropertyGrid properties={mockProperties} activeFilters={activeFilters} />

      {/* Map Toggle */}
      <MapToggle />
    </div>
  );
}

