interface SliderProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (value: number) => void;
  displayMin?: number;
  displayMax?: number;
}

export default function ParameterSlider({
  label,
  value,
  min,
  max,
  step = 0.01,
  onChange,
  displayMin,
  displayMax,
}: SliderProps) {
  return (
    <div className="mb-4">
      <label className="block text-sm font-medium mb-1">{label}</label>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full h-2 bg-gray-200 dark:bg-gray-600 rounded-lg appearance-none cursor-pointer"
        style={{ accentColor: '#6366f1' }}
      />
      <div className="flex justify-between text-xs mt-1">
        <span>{displayMin ?? min}</span>
        <span>{displayMax ?? max}</span>
      </div>
    </div>
  );
}