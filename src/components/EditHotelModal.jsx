import { useEffect, useRef, useState } from "react";
import Swal from "sweetalert2";
import { updateHotel } from "@/utils/hotelStorage";

export default function EditHotelModal({ hotel, isOpen, onClose }) {

  const fileRef = useRef();

  const [form, setForm] = useState({
    id: null,
    name: "",
    location: "",
    price: "",
    rating: "",
    reviews: "",
    image: "",
    soldOut: false
  });

  const [preview, setPreview] = useState("");



  // โหลดข้อมูลโรงแรม
  useEffect(() => {

    if (hotel) {

      setForm({
        id: hotel.id,
        name: hotel.name || "",
        location: hotel.location || "",
        price: hotel.price || "",
        rating: hotel.rating ?? "",
        reviews: hotel.reviews ?? "",
        image: hotel.image || "",
        soldOut: hotel.soldOut || false
      });

      setPreview(hotel.image || "");

    }

  }, [hotel]);



  // เลือกรูป
  const handleImageChange = (e) => {

    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onloadend = () => {

      setPreview(reader.result);

      setForm({
        ...form,
        image: reader.result
      });

    };

    reader.readAsDataURL(file);

  };



  // save
  const handleSave = () => {

    if (!form.name || !form.location || !form.price) {

      Swal.fire({
        icon: "warning",
        title: "กรอกข้อมูลให้ครบ"
      });

      return;
    }

    updateHotel({
      ...form,
      price: Number(form.price),
      rating: Number(form.rating),
      reviews: Number(form.reviews)
    });

    Swal.fire({
      icon: "success",
      title: "บันทึกสำเร็จ",
      timer: 1400,
      showConfirmButton: false
    });

    onClose();

  };



  if (!isOpen) return null;



  return (

    <div className="fixed inset-0 z-50 flex items-center justify-center">

      {/* backdrop */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />


      {/* modal */}
      <div className="relative w-[420px] bg-white rounded-3xl shadow-2xl p-6 animate-scaleIn">

        {/* header */}
        <div className="text-center mb-5">
          <h2 className="text-2xl font-bold text-slate-800">
            แก้ไขโรงแรม
          </h2>
          <p className="text-slate-400 text-sm">
            แก้ไขข้อมูลโรงแรมในระบบ
          </p>
        </div>



        {/* upload image */}
        <div
          onClick={() => fileRef.current.click()}
          className="mb-4 cursor-pointer group"
        >

          <input
            type="file"
            ref={fileRef}
            hidden
            accept="image/*"
            onChange={handleImageChange}
          />

          {preview ? (
            <div className="relative">
              <img
                src={preview}
                className="w-full h-[140px] object-cover rounded-xl border-2 border-dashed border-blue-300"
              />

              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 rounded-xl flex items-center justify-center transition">
                <span className="text-white text-sm opacity-0 group-hover:opacity-100">
                  คลิกเพื่อเปลี่ยนรูป
                </span>
              </div>
            </div>
          ) : (
            <div className="h-[140px] border-2 border-dashed border-slate-300 rounded-xl flex items-center justify-center text-slate-400 group-hover:border-blue-400 group-hover:text-blue-500 transition">
              คลิกเพื่ออัพโหลดรูป
            </div>
          )}

        </div>



        {/* name */}
        <input
          className="w-full mb-3 px-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400"
          placeholder="ชื่อโรงแรม"
          value={form.name}
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
        />


        {/* location */}
        <input
          className="w-full mb-3 px-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400"
          placeholder="สถานที่"
          value={form.location}
          onChange={(e) =>
            setForm({ ...form, location: e.target.value })
          }
        />


        {/* price */}
        <input
          type="number"
          className="w-full mb-3 px-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400"
          placeholder="ราคา"
          value={form.price}
          onChange={(e) =>
            setForm({ ...form, price: e.target.value })
          }
        />


        {/* rating + reviews */}
        <div className="grid grid-cols-2 gap-2 mb-3">

          <input
            type="number"
            step="0.1"
            min="0"
            max="10"
            placeholder="Rating (0-10)"
            value={form.rating}
            onChange={(e) =>
              setForm({ ...form, rating: e.target.value })
            }
            className="px-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <input
            type="number"
            min="0"
            placeholder="Reviews"
            value={form.reviews}
            onChange={(e) =>
              setForm({ ...form, reviews: e.target.value })
            }
            className="px-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

        </div>



        {/* soldout */}
        <label className="flex items-center gap-2 mb-5 cursor-pointer">

          <input
            type="checkbox"
            checked={form.soldOut}
            onChange={(e) =>
              setForm({
                ...form,
                soldOut: e.target.checked
              })
            }
          />

          <span className="text-slate-600">
            Sold Out
          </span>

        </label>



        {/* buttons */}
        <div className="flex justify-end gap-3">

          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-slate-200 hover:bg-slate-300 font-semibold"
          >
            ยกเลิก
          </button>

          <button
            onClick={handleSave}
            className="px-5 py-2 rounded-xl text-white font-semibold
            bg-gradient-to-r from-blue-500 to-indigo-600
            hover:from-blue-600 hover:to-indigo-700
            shadow-md hover:shadow-lg transition"
          >
            บันทึก
          </button>

        </div>

      </div>


      <style jsx>{`
        .animate-scaleIn {
          animation: scaleIn 0.2s ease;
        }
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.9); }
          to { opacity: 1; transform: scale(1); }
        }
      `}</style>

    </div>

  );

}
