import MapPreview from "./MapPreview";
import PriceRangeSlider from "./PriceRangeSlider";

export default function FilterSidebar({
  priceRange,
  setPriceRange,
}) {
  return (
    <aside className="w-full lg:w-72 flex-shrink-0 space-y-6">

      <MapPreview />

      <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800">

        <h2 className="text-lg font-bold mb-6">
          ตัวกรองราคา
        </h2>

        <PriceRangeSlider
          min={0}
          max={10000}
          step={500}   // ⭐ เพิ่มทีละ 500
          value={priceRange}
          onChange={setPriceRange}
        />

      </div>

    </aside>
  );
}
