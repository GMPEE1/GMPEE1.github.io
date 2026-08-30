import React from "react";
import BG2 from "@/assets/BG2.jpg";
import SearchBar from "@/components/ui/SearchBar";
import { promotion } from "@/data/promotion";
import Hotels from "@/data/Hotels";

const Home = () => {
  const recommendedHotels = Hotels.slice(0, 2);

  return (
    <div className="relative">

      {/* Hero Section */}
      <div
        className="relative w-full h-[650px] bg-cover bg-center bg-fixed flex flex-col items-center justify-center"
        style={{ backgroundImage: `url(${BG2})` }}
      >
        <div className="absolute inset-0 bg-black/30"></div>

        <div className="relative z-10 flex flex-col items-center text-center px-4">
          <h1 className="text-white text-5xl md:text-6xl font-bold mb-8 drop-shadow-lg">
            จองที่พักในราคาถูกต้อง{" "}
            <span className="text-blue-400">Click</span>
            <span className="text-orange-400">Pa</span>
            <span className="text-green-400">k</span>
          </h1>

          <p className="text-white/90 mb-8 text-lg drop-shadow">
            ค้นหาโรงแรม รีสอร์ท และที่พักราคาดีที่สุด
          </p>

          <div className="w-full max-w-4xl shadow-2xl rounded-xl mt-6">
            <SearchBar />
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="bg-gray-100 rounded-t-3xl -mt-10 relative z-20 pt-16 pb-24 flex justify-center">
        <div className="w-full max-w-6xl px-6">

          {/* ================= PROMOTION ================= */}
          <div className="text-left">
            <h2 className="text-3xl font-bold">
              ส่วนลดล่าสุด
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-10">
              {promotion.map((item) => (
                <div key={item.id}>
                  <div className="overflow-hidden rounded-xl shadow-md">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-56 object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>

                  <h3 className="text-xl font-semibold mt-4">
                    {item.name}
                  </h3>

                  <p className="text-gray-600 mt-1">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* ================= RECOMMENDED HOTELS ================= */}
          <div className="mt-20 text-left">
            <h2 className="text-3xl font-bold">
              โรงแรมแนะนำ
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-10">
              {recommendedHotels.map((hotel) => (
                <div
                  key={hotel.id}
                  className="bg-white rounded-xl shadow-md hover:shadow-xl transition overflow-hidden"
                >
                  <div className="overflow-hidden">
                    <img
                      src={hotel.image}
                      alt={hotel.name}
                      className="w-full h-56 object-cover hover:scale-105 transition duration-500"
                    />
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-bold">
                      {hotel.name}
                    </h3>

                    <p className="text-gray-500 text-sm mt-1">
                      {hotel.location}
                    </p>

                    <p className="mt-3 text-gray-600 line-clamp-2">
                      {hotel.description}
                    </p>

                    <div className="flex justify-between items-center mt-5">
                      <div className="flex items-center gap-2">
                        <span className="bg-blue-600 text-white px-2 py-1 rounded text-sm">
                          {hotel.rating}
                        </span>
                        <span className="text-gray-500 text-sm">
                          ({hotel.reviews} รีวิว)
                        </span>
                      </div>

                      <div className="text-right">
                        <p className="text-gray-500 text-sm">
                          ต่อคืน
                        </p>
                        <p className="text-xl font-bold text-blue-600">
                          ฿{hotel.price.toLocaleString()}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
