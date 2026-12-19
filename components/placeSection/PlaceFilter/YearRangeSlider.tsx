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
  return (
    <div>
      <input
        type="range"
        min={min}
        max={max}
        value={value[0]}
        onChange={(e) =>
          onChange([Math.min(Number(e.target.value), value[1]), value[1]])
        }
      />
      <input
        type="range"
        min={min}
        max={max}
        value={value[1]}
        onChange={(e) =>
          onChange([value[0], Math.max(Number(e.target.value), value[0])])
        }
      />
      <span>
        {value[0]} - {value[1]}
      </span>
    </div>
  );
}
