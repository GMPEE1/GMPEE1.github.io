import React from "react";
import { Link } from "react-router-dom";

import {
  MapPin,
  Phone,
  Mail,
  Facebook,
  Instagram,
  Twitter,
  Send
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="relative bg-gradient-to-b from-gray-900 to-black text-gray-300 pt-16 pb-8">

      {/* top gradient line */}
      <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-blue-500 via-orange-400 to-green-400"></div>

      <div className="max-w-7xl mx-auto px-6">

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Logo + About */}
          <div>
            <h2 className="text-3xl font-bold text-white mb-4">
              Click
              <span className="text-orange-400">Pa</span>
              <span className="text-green-400">k</span>
            </h2>

            <p className="text-gray-400 leading-relaxed mb-4">
              แพลตฟอร์มจองที่พักที่ดีที่สุด
              ค้นหาโรงแรม รีสอร์ท และโปรโมชั่นพิเศษได้ง่าย ๆ
            </p>

            {/* subscribe */}
            <div className="flex mt-4">
              <input
                type="email"
                placeholder="อีเมลของคุณ"
                className="bg-gray-800 px-4 py-2 rounded-l-lg outline-none w-full focus:ring-2 focus:ring-blue-500"
              />

              <button className="bg-blue-600 hover:bg-blue-700 px-4 rounded-r-lg transition flex items-center justify-center">
                <Send size={18} />
              </button>
            </div>
          </div>

          {/* Menu */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-lg">
              เมนู
            </h3>
            <ul className="space-y-3">
              <Link
                to="/"
                className="block relative group w-fit text-gray-300 hover:text-white transition"
              >
                หน้าแรก
                <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
              </Link>

              <Link
                to="/Hotel"
                className="block relative group w-fit text-gray-300 hover:text-white transition"
              >
                โรงแรม
                <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
              </Link>

              <Link
                to="/promotions"
                className="block relative group w-fit text-gray-300 hover:text-white transition"
              >
                โปรโมชั่น
                <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
              </Link>

              <Link
                to="/about"
                className="block relative group w-fit text-gray-300 hover:text-white transition"
              >
                เกี่ยวกับเรา
                <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
              </Link>

            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-lg">
              ติดต่อเรา
            </h3>

            <div className="space-y-4 ">

              <div className="flex items-center justify-center gap-3 hover:text-white transition">
                <MapPin className="text-blue-400" size={18} />
                กรุงเทพ ประเทศไทย
              </div>

              <div className="flex items-center justify-center gap-3 hover:text-white transition">
                <Phone className="text-green-400" size={18} />
                +66 12 345 6789
              </div>

              <div className="flex items-center justify-center gap-3 hover:text-white transition">
                <Mail className="text-orange-400" size={18} />
                support@clickpak.com
              </div>

            </div>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-lg ">
              ติดตามเรา
            </h3>

            <div className="flex gap-4 justify-center">

              {[
                { icon: Facebook, color: "hover:bg-blue-600" },
                { icon: Instagram, color: "hover:bg-pink-600" },
                { icon: Twitter, color: "hover:bg-sky-500" }
              ].map(({ icon: Icon, color }, index) => (
                <div
                  key={index}
                  className={`
                    p-3 bg-gray-800 rounded-full cursor-pointer
                    transition-all duration-300
                    hover:scale-110 hover:shadow-lg
                    ${color}
                  `}
                >
                  <Icon size={18} />
                </div>
              ))}

            </div>

          </div>

        </div>

        {/* bottom */}
        <div className="border-t border-gray-800 mt-12 pt-6 text-center">

          <p className="text-gray-500">
            © 2026 ClickPak. All rights reserved.
          </p>

          <p className="text-gray-600 text-sm mt-2">
            Made with ❤️ in Thailand
          </p>

        </div>

      </div>
    </footer>
  );
};

export default Footer;
