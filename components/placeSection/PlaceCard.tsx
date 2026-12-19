import type { Place } from "@/data/place";
import Image from "next/image";

type PlaceCardProps = {
  place: Place;
};

export default function PlaceCard({ place }: PlaceCardProps) {
  return (
    <div className="bg-card rounded-[10px] px-5 pb-5 pt-[15px] min-h-[415px] flex flex-col gap-4">
      <div className="relative aspect-[360/227] rounded-[5px] overflow-hidden">
        <Image
          src={place.imageSrc}
          alt={place.title}
          fill
          sizes="25vw"
          className="object-cover"
        />
      </div>
      <div className="flex justify-between">
        <h3 className="text-base font-bold">{place.title}</h3>
        <span className="text-base">{place.year}</span>
      </div>
      <p className="text-sm line-clamp-6">{place.description}</p>
    </div>
  );
}
