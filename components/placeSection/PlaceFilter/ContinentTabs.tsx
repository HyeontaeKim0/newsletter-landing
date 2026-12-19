import { CONTINENTS, type Continent } from "@/data/place";

type ContinentTabsProps = {
  selected: Continent;
  onChange: (continent: Continent) => void;
};

export default function ContinentTabs({
  selected,
  onChange,
}: ContinentTabsProps) {
  return (
    <div className="inline-flex h-[50px] rounded-full border border-black/50 p-[5px]">
      {CONTINENTS.map((continent) => (
        <button
          key={continent}
          className={`h-[40px] px-4 rounded-full font-exo2 text-base ${selected === continent ? "bg-black text-white" : "bg-transparent text-black"}`}
          onClick={() => onChange(continent)}
        >
          {continent}
        </button>
      ))}
    </div>
  );
}
