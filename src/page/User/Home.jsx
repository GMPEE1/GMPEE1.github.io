import React from "react";
import BG2 from "@/assets/BG2.jpg";
import SearchBar from "@/components/ui/SearchBar";
import { promotion } from "@/data/promotion";

const Home = () => {
  return (
    <div className="relative">

      {/* Background section */}
      <div
        className="relative w-full h-[650px]  bg-cover bg-center bg-fixed flex flex-col items-center justify-center"
        style={{ backgroundImage: `url(${BG2})` }}
      >

        {/* Overlay ทำให้ text ชัดขึ้น */}
        <div className="absolute inset-0 bg-black/30"></div>

        {/* Content */}
        <div className="relative z-10 flex flex-col items-center">

          {/* Title */}
          <h1 className="text-white text-5xl md:text-6xl font-bold mb-8 text-center drop-shadow-lg">
            จองที่พักในราคาถูกต้อง{" "}
            <span className="text-blue-400">Click</span>
            <span className="text-orange-400">Pa</span>
            <span className="text-green-400">k</span>
          </h1>

          {/* Subtitle */}
          <p className="text-white/90 mb-8 text-lg drop-shadow">
            ค้นหาโรงแรม รีสอร์ท และที่พักราคาดีที่สุด
          </p>

          {/* Search Bar */}
          <div className="w-full max-w-4xl shadow-2xl rounded-xl mt-10 items-center">
            <SearchBar />
          </div>

        </div>

      </div>

      {/* Section ด้านล่าง */}
        <div className="bg-gray-100 rounded-t-3xl -mt-10 relative z-20 pt-10 pl-95 pr-95 pb-10">
          {/* content future */}
          <div>
            <p className="text-4xl text-left">ส่วนลดล่าสุด</p>

            <div className="grid grid-cols-3 gap-5">
              {promotion.map((item) => (
                <div key={item.id} className="mt-6">
                  
                  {/* 👇 กล่องครอบ */}
                  <div className="overflow-hidden rounded-xl">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-auto transition-transform duration-500 hover:scale-110"
                    />
                  </div>

                  <h2 className="text-left text-3xl pt-4">{item.name}</h2>
                  <p className="text-left pt-2">{item.label}</p>
                </div>
              ))}
            </div>
          </div>

      </div>
    </div>
  );
};

export default Home;
