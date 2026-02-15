import { useEffect, useState } from "react";
import { getHotels } from "@/utils/hotelStorage";

import FilterSidebar from "@/components/FilterSidebar";
import HotelCard from "@/components/HotelCard";

export default function Hotel() {

  const [hotels, setHotels] = useState([]);
  const [priceRange, setPriceRange] = useState(10000);
  const [sortBy, setSortBy] = useState("default");

  useEffect(() => {
    setHotels(getHotels());
  }, []);

  useEffect(() => {

    const handleUpdate = () => {
      setHotels(getHotels());
    };

    window.addEventListener("hotelsUpdated", handleUpdate);

    return () =>
      window.removeEventListener("hotelsUpdated", handleUpdate);

  }, []);


  // FILTER
  let filteredHotels = hotels.filter(
    hotel => hotel.price <= priceRange
  );


  // SORT
  if (sortBy === "price-low") {
    filteredHotels.sort((a, b) => a.price - b.price);
  }

  if (sortBy === "price-high") {
    filteredHotels.sort((a, b) => b.price - a.price);
  }

  if (sortBy === "name") {
    filteredHotels.sort((a, b) =>
      a.name.localeCompare(b.name)
    );
  }


  return (
    <div className="bg-slate-100 min-h-screen mt-16">

      {/* HEADER */}
      <div className="bg-white border-b shadow-sm">

        <div className="max-w-7xl mx-auto px-6 py-6">

          <div className="flex justify-between items-center">

            <div>

              <h1 className="text-2xl font-bold text-slate-800">
                ค้นหาโรงแรม
              </h1>

              <p className="text-slate-500 text-sm mt-1">
                พบ {filteredHotels.length} โรงแรม
              </p>

            </div>


            {/* SORT */}
            <select
              value={sortBy}
              onChange={(e) =>
                setSortBy(e.target.value)
              }
              className="
                border rounded-lg px-3 py-2
                text-sm
                focus:outline-none
                focus:ring-2 focus:ring-blue-500
                bg-white
              "
            >
              <option value="default">
                เรียงตามค่าเริ่มต้น
              </option>

              <option value="price-low">
                ราคาต่ำ → สูง
              </option>

              <option value="price-high">
                ราคาสูง → ต่ำ
              </option>

              <option value="name">
                ชื่อ A → Z
              </option>

            </select>

          </div>

        </div>

      </div>


      {/* CONTENT */}
      <div className="max-w-7xl mx-auto px-6 py-8">

        <div className="grid grid-cols-12 gap-6">


          {/* SIDEBAR */}
          <div className="col-span-12 lg:col-span-3">

            <div className="
              sticky top-24
            ">

              <h2 className="font-semibold text-slate-800 mb-4">
                ตัวกรอง
              </h2>

              <FilterSidebar
                priceRange={priceRange}
                setPriceRange={setPriceRange}
              />

            </div>

          </div>


          {/* HOTEL LIST */}
          <div className="col-span-12 lg:col-span-9">

            {filteredHotels.length === 0 ? (

              <div className="
                bg-white
                border
                rounded-xl
                p-16
                text-center
                shadow-sm
              ">

                <div className="text-6xl mb-4">
                  🏨
                </div>

                <h3 className="text-lg font-semibold text-slate-700">
                  ไม่พบโรงแรม
                </h3>

                <p className="text-slate-500 mt-1 text-sm">
                  ลองเปลี่ยนช่วงราคา
                </p>

              </div>

            ) : (

              <div className="space-y-5">

                {filteredHotels.map(hotel => (

                  <div key={hotel.id}>
                    <HotelCard hotel={hotel} />
                  </div>

                ))}

              </div>

            )}

          </div>

        </div>

      </div>

    </div>
  );
}
