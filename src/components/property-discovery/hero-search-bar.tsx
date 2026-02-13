"use client";

import { Search, MapPin, Calendar, Users } from "lucide-react";
import { useState } from "react";

export function HeroSearchBar() {
  const [location, setLocation] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("");

  return (
    <div className="w-full max-w-[850px] mx-auto px-6 pt-6 pb-8">
      <div className="bg-white rounded-full card-shadow hover:card-shadow-hover transition-smooth p-2 flex items-center gap-2">
        {/* Location */}
        <div className="flex items-center gap-3 px-6 py-3 flex-1 border-r border-[#EBEBEB]">
          <MapPin className="w-5 h-5 text-[#717171]" />
          <div className="flex flex-col">
            <label className="text-xs font-semibold text-[#222222]">Where</label>
            <input
              type="text"
              placeholder="Search destinations"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="text-sm text-[#717171] outline-none bg-transparent placeholder:text-[#717171]"
            />
          </div>
        </div>

        {/* Check In */}
        <div className="flex items-center gap-3 px-6 py-3 flex-1 border-r border-[#EBEBEB]">
          <Calendar className="w-5 h-5 text-[#717171]" />
          <div className="flex flex-col">
            <label className="text-xs font-semibold text-[#222222]">Check in</label>
            <input
              type="text"
              placeholder="Add dates"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              className="text-sm text-[#717171] outline-none bg-transparent placeholder:text-[#717171]"
            />
          </div>
        </div>

        {/* Check Out */}
        <div className="flex items-center gap-3 px-6 py-3 flex-1 border-r border-[#EBEBEB]">
          <Calendar className="w-5 h-5 text-[#717171]" />
          <div className="flex flex-col">
            <label className="text-xs font-semibold text-[#222222]">Check out</label>
            <input
              type="text"
              placeholder="Add dates"
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              className="text-sm text-[#717171] outline-none bg-transparent placeholder:text-[#717171]"
            />
          </div>
        </div>

        {/* Guests */}
        <div className="flex items-center gap-3 px-6 py-3 flex-1">
          <Users className="w-5 h-5 text-[#717171]" />
          <div className="flex flex-col flex-1">
            <label className="text-xs font-semibold text-[#222222]">Who</label>
            <input
              type="text"
              placeholder="Add guests"
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
              className="text-sm text-[#717171] outline-none bg-transparent placeholder:text-[#717171]"
            />
          </div>
        </div>

        {/* Search Button */}
        <button className="bg-[#FF5A5F] hover:bg-[#FF5A5F]/90 text-white rounded-full p-4 transition-smooth">
          <Search className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
