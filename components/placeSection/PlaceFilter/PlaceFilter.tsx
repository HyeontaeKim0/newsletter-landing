"use client";

import PlaceCard from "../PlaceCard";

import { useState } from "react";
import { places, type Continent } from "@/data/place";
import ContinentTabs from "./ContinentTabs";

export default function PlaceFilter() {
  const [continent, setContinent] = useState<Continent>("All");

  const filteredPlaces = places.filter(
    (place) => continent === "All" || place.continent === continent,
  );

  return (
    <div className="mt-[59px]">
      <ContinentTabs selected={continent} onChange={setContinent} />
      <div className="grid grid-cols-4 gap-5 mt-[67px]">
        {filteredPlaces.map((place) => (
          <PlaceCard key={place.id} place={place} />
        ))}
      </div>
    </div>
  );
}
