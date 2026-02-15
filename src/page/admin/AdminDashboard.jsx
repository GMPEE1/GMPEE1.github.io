import { useEffect, useState } from "react";
import Swal from "sweetalert2";

import {
  getHotels,
  deleteHotel
} from "@/utils/hotelStorage";

import EditHotelModal from "@/components/EditHotelModal";
import AddHotelModal from "@/components/AddHotelModal";

export default function AdminDashboard() {

  const [hotels, setHotels] = useState([]);

  const [selectedHotel, setSelectedHotel] = useState(null);

  const [openEdit, setOpenEdit] = useState(false);

  const [openAdd, setOpenAdd] = useState(false);



  // โหลดข้อมูล
  const loadHotels = () => {

    const data = getHotels();

    setHotels(data || []);

  };



  // โหลดครั้งแรก + sync realtime
  useEffect(() => {

    loadHotels();

    const handleUpdate = () => loadHotels();

    window.addEventListener("hotelsUpdated", handleUpdate);

    return () =>
      window.removeEventListener("hotelsUpdated", handleUpdate);

  }, []);



  // เปิด modal แก้ไข
  const handleEdit = (hotel) => {

    setSelectedHotel(hotel);

    setOpenEdit(true);

  };



  // ลบ
  const handleDelete = (hotel) => {

    Swal.fire({
      title: "ยืนยันการลบ?",
      text: hotel.name,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#ef4444",
      cancelButtonColor: "#64748b",
      confirmButtonText: "ลบ",
      cancelButtonText: "ยกเลิก"
    }).then((result) => {

      if (result.isConfirmed) {

        deleteHotel(hotel.id);

        Swal.fire({
          icon: "success",
          title: "ลบสำเร็จ",
          timer: 1200,
          showConfirmButton: false
        });

      }

    });

  };



  return (

    <div className="min-h-screen bg-slate-100 py-10 px-4 mt-12">

      <div className="max-w-6xl mx-auto">

        {/* HEADER */}
        <div className="flex justify-between items-center mb-8">

          <div>

            <h1 className="text-4xl font-bold text-slate-800">
              Admin Dashboard
            </h1>

            <p className="text-slate-500 mt-1">
              จัดการข้อมูลโรงแรมทั้งหมด
            </p>

          </div>



          {/* ADD BUTTON */}
          <button
            onClick={() => setOpenAdd(true)}
            className="
            bg-emerald-500 hover:bg-emerald-600
            text-white font-semibold
            px-5 py-2 rounded-xl
            shadow-md hover:shadow-lg
            transition
            "
          >
            + เพิ่มโรงแรม
          </button>

        </div>



        {/* TABLE */}
        <div className="bg-white rounded-2xl shadow border overflow-hidden">

          <table className="w-full">

            <thead className="bg-slate-50 text-slate-600 text-sm">

              <tr>

                <th className="px-6 py-4 text-canter">
                  รูป
                </th>

                <th className="px-6 py-4 text-canter">
                  โรงแรม
                </th>

                <th className="px-6 py-4 text-canter">
                  สถานที่
                </th>

                <th className="px-6 py-4 text-canter">
                  ราคา
                </th>

                <th className="px-6 py-4 text-canter">
                  Rating
                </th>

                <th className="px-6 py-4 text-canter">
                  สถานะ
                </th>

                <th className="px-6 py-4 text-center">
                  จัดการ
                </th>

              </tr>

            </thead>



            <tbody>

              {hotels.map((hotel) => (

                <tr
                  key={hotel.id}
                  className="border-t hover:bg-slate-50 transition"
                >

                  {/* IMAGE */}
                  <td className="px-6 py-4">

                    <img
                      src={hotel.image}
                      className="w-16 h-16 object-cover rounded-xl shadow"
                    />

                  </td>



                  {/* NAME */}
                  <td className="px-6 py-4">

                    <div className="font-semibold text-slate-800">
                      {hotel.name}
                    </div>

                    <div className="text-xs text-slate-400">
                      ID: {hotel.id}
                    </div>

                  </td>



                  {/* LOCATION */}
                  <td className="px-6 py-4 text-slate-600">
                    {hotel.location}
                  </td>



                  {/* PRICE */}
                  <td className="px-6 py-4">

                    <div className="font-bold text-blue-600">
                      ฿{hotel.price?.toLocaleString()}
                    </div>

                    <div className="text-xs text-slate-400">
                      ต่อคืน
                    </div>

                  </td>



                  {/* RATING */}
                  <td className="px-6 py-4">

                    <div className="font-semibold text-amber-500">
                      ⭐ {hotel.rating || 0}
                    </div>

                    <div className="text-xs text-slate-400">
                      {hotel.reviews || 0} reviews
                    </div>

                  </td>



                  {/* STATUS */}
                  <td className="px-6 py-4">

                    <span className={`
                      px-3 py-1 rounded-full text-xs font-semibold
                      ${hotel.soldOut
                        ? "bg-red-100 text-red-600"
                        : "bg-green-100 text-green-600"}
                    `}>

                      {hotel.soldOut
                        ? "Sold Out"
                        : "Available"}

                    </span>

                  </td>



                  {/* ACTION */}
                  <td className="px-6 py-4 text-center">

                    <div className="flex justify-center gap-2">

                      <button
                        onClick={() => handleEdit(hotel)}
                        className="
                        bg-blue-500 hover:bg-blue-600
                        text-white px-3 py-1 rounded-lg
                        "
                      >
                        แก้ไข
                      </button>



                      <button
                        onClick={() => handleDelete(hotel)}
                        className="
                        bg-red-500 hover:bg-red-600
                        text-white px-3 py-1 rounded-lg
                        "
                      >
                        ลบ
                      </button>

                    </div>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>



      {/* MODALS */}

      <EditHotelModal
        hotel={selectedHotel}
        isOpen={openEdit}
        onClose={() => setOpenEdit(false)}
      />



      <AddHotelModal
        isOpen={openAdd}
        onClose={() => setOpenAdd(false)}
      />

    </div>

  );

}
