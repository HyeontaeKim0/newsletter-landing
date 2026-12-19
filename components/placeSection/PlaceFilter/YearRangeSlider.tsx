type YearRangeSliderProps = {
  min: number;
  max: number;
  value: [number, number];
  onChange: (value: [number, number]) => void;
};

export default function YearRangeSlider({
  min,
  max,
  value,
  onChange,
}: YearRangeSliderProps) {
  const toPercent = (year: number) => ((year - min) / (max - min)) * 100;

  return (
    <div className="relative h-[50px] w-full max-w-[408px] rounded-full border border-black/50">
      <div className="absolute inset-y-0 left-[25px] right-[25px]">
        <div className="absolute top-1/2 -translate-y-1/2 h-[10px] w-full rounded-full bg-[#999]" />

        <div
          className="absolute top-1/2 -translate-y-1/2 h-[10px] bg-black"
          style={{
            left: `${toPercent(value[0])}%`,
            right: `${100 - toPercent(value[1])}%`,
          }}
        />
        <div
          className="font-exo2 text-[14px] pointer-events-none absolute top-1/2 -translate-x-1/2 -translate-y-1/2 size-10 rounded-full bg-black text-white flex items-center justify-center"
          style={{ left: `${toPercent(value[0])}%` }}
        >
          {value[0]}
        </div>
        <div
          className="font-exo2 text-[14px] pointer-events-none absolute top-1/2 -translate-x-1/2 -translate-y-1/2 size-10 rounded-full bg-black text-white flex items-center justify-center"
          style={{ left: `${toPercent(value[1])}%` }}
        >
          {value[1]}
        </div>
      </div>
      <input
        className="range-input"
        type="range"
        min={min}
        max={max}
        value={value[0]}
        onChange={(e) =>
          onChange([Math.min(Number(e.target.value), value[1]), value[1]])
        }
      />
      <input
        className="range-input"
        type="range"
        min={min}
        max={max}
        value={value[1]}
        onChange={(e) =>
          onChange([value[0], Math.max(Number(e.target.value), value[0])])
        }
      />
    </div>
  );
}
