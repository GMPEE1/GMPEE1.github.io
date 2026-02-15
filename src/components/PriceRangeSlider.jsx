import { useState } from "react";

export default function PriceRangeSlider({
  min = 0,
  max = 10000,
  step = 500,
  value,
  onChange,
}) {
  const handleChange = (e) => {
    const newValue = Number(e.target.value);
    onChange(newValue);
  };

  return (
    <div className="space-y-4">

      {/* Label */}
      <div className="flex justify-between items-center">
        <span className="text-sm font-medium">
          ราคา: 0 - {value.toLocaleString()} บาท
        </span>

        <span className="text-xs text-slate-500">
          เพิ่มทีละ {step} บาท
        </span>
      </div>

      {/* Slider */}
      <input
        type="range"
        min={min}
        max={max}
        step={step}   // ⭐ สำคัญมาก
        value={value}
        onChange={handleChange}
        className="
          w-full
          h-2
          bg-slate-200
          rounded-lg
          appearance-none
          cursor-pointer
          accent-primary
        "
      />

      {/* Scale */}
      <div className="flex justify-between text-xs text-slate-400">
        <span>{min}</span>
        <span>{max}</span>
      </div>

    </div>
  );
}
