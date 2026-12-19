"use client";

import PlaceCard from "../PlaceCard";

import { useState } from "react";
import { places, type Continent, YEAR_RANGE } from "@/data/place";
import ContinentTabs from "./ContinentTabs";
import YearRangeSlider from "./YearRangeSlider";

export default function PlaceFilter() {
  const [continent, setContinent] = useState<Continent>("All");

  const [yearRange, setYearRange] = useState<[number, number]>([
    YEAR_RANGE.min,
    YEAR_RANGE.max,
  ]);

  const filteredPlaces = places.filter(
    (place) =>
      (continent === "All" || place.continent === continent) &&
      yearRange[0] <= place.year &&
      place.year <= yearRange[1],
  );

  return (
    <div className="mt-[59px]">
      <div className="flex items-center gap-5">
        <ContinentTabs selected={continent} onChange={setContinent} />
        <YearRangeSlider
          min={YEAR_RANGE.min}
          max={YEAR_RANGE.max}
          value={yearRange}
          onChange={setYearRange}
        />
      </div>
      {filteredPlaces.length === 0 ? (
        <div className="mt-[67px] min-h-[415px] flex items-center justify-center text-black/60">
          No places match your filters
        </div>
      ) : (
        <div className="grid grid-cols-4 gap-5 mt-[67px]">
          {filteredPlaces.map((place) => (
            <PlaceCard key={place.id} place={place} />
          ))}
        </div>
      )}
    </div>
  );
}
