"use client";

import { Map, Grid3x3 } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export function MapToggle() {
  const [showMap, setShowMap] = useState(false);

  return (
    <button
      onClick={() => setShowMap(!showMap)}
      className={cn(
        "fixed bottom-8 left-1/2 -translate-x-1/2 z-40",
        "bg-[#222222] text-white px-6 py-3 rounded-full",
        "flex items-center gap-2",
        "card-shadow hover:card-shadow-hover transition-smooth",
        "font-semibold"
      )}
    >
      {showMap ? (
        <>
          <Grid3x3 className="w-5 h-5" />
          <span>Show Grid</span>
        </>
      ) : (
        <>
          <Map className="w-5 h-5" />
          <span>Show Map</span>
        </>
      )}
    </button>
  );
}
