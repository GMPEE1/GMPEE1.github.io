import { useState, useRef, useEffect } from "react";
import Swal from "sweetalert2";
import { saveHotels, getHotels } from "@/utils/hotelStorage";

export default function AddHotelModal({ isOpen, onClose }) {

  const fileInputRef = useRef(null);

  const [form, setForm] = useState({
    name: "",
    location: "",
    price: "",
    soldOut: false,
    image: ""
  });

  const [preview, setPreview] = useState("");

  useEffect(() => {
    if (isOpen) {
      setForm({
        name: "",
        location: "",
        price: "",
        soldOut: false,
        image: ""
      });
      setPreview("");
    }
  }, [isOpen]);


  if (!isOpen) return null;


  // click upload
  const handleClickUpload = () => {
    fileInputRef.current.click();
  };


  // handle image
  const handleImage = (file) => {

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
      Swal.fire("กรอกข้อมูลให้ครบ", "", "warning");
      return;
    }

    const hotels = getHotels();

    const newHotel = {
      id: Date.now(),
      name: form.name,
      location: form.location,
      price: Number(form.price),
      soldOut: form.soldOut,
      image: form.image || "https://via.placeholder.com/300x200"
    };

    saveHotels([...hotels, newHotel]);

    Swal.fire({
      icon: "success",
      title: "เพิ่มโรงแรมสำเร็จ",
      timer: 1500,
      showConfirmButton: false
    });

    onClose();
  };


  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center items-center z-50">

      <div className="bg-white w-[420px] rounded-3xl shadow-2xl p-6 animate-in fade-in zoom-in duration-200">

        {/* header */}
        <div className="text-center mb-5">
          <h2 className="text-2xl font-bold text-slate-800">
            เพิ่มโรงแรมใหม่
          </h2>

          <p className="text-slate-400 text-sm">
            เพิ่มข้อมูลโรงแรมเข้าสู่ระบบ
          </p>
        </div>


        {/* IMAGE UPLOAD */}
        <div
          onClick={handleClickUpload}
          onDrop={(e) => {
            e.preventDefault();
            const file = e.dataTransfer.files[0];
            if (file) handleImage(file);
          }}
          onDragOver={(e) => e.preventDefault()}
          className="
            relative
            mb-5
            border-2 border-dashed border-slate-300
            rounded-2xl
            h-[180px]
            flex items-center justify-center
            cursor-pointer
            overflow-hidden
            group
            hover:border-blue-400
            hover:bg-blue-50/30
            transition
          "
        >

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files[0];
              if (file) handleImage(file);
            }}
          />

          {preview ? (
            <>
              <img
                src={preview}
                className="
                  w-full h-full object-cover
                  group-hover:brightness-75
                  transition
                "
              />

              <div className="
                absolute inset-0
                flex items-center justify-center
                opacity-0 group-hover:opacity-100
                transition
              ">
                <div className="
                  bg-black/60 text-white
                  px-4 py-2 rounded-xl text-sm font-semibold
                ">
                  เปลี่ยนรูปภาพ
                </div>
              </div>
            </>
          ) : (
            <div className="text-center">

              <div className="text-slate-400 font-medium">
                คลิกเพื่ออัพโหลดรูป
              </div>

              <div className="text-xs text-slate-400">
                หรือ ลากรูปมาวาง
              </div>

            </div>
          )}

        </div>


        {/* INPUTS */}
        <div className="space-y-3">

          <input
            type="text"
            placeholder="ชื่อโรงแรม"
            value={form.name}
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
            className="w-full border rounded-xl px-4 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
          />

          <input
            type="text"
            placeholder="สถานที่"
            value={form.location}
            onChange={(e) =>
              setForm({ ...form, location: e.target.value })
            }
            className="w-full border rounded-xl px-4 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
          />

          <input
            type="number"
            placeholder="ราคา"
            value={form.price}
            onChange={(e) =>
              setForm({ ...form, price: e.target.value })
            }
            className="w-full border rounded-xl px-4 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
          />


          {/* status */}
          <label className="flex items-center gap-2 cursor-pointer">

            <input
              type="checkbox"
              checked={form.soldOut}
              onChange={(e) =>
                setForm({ ...form, soldOut: e.target.checked })
              }
            />

            Sold Out

          </label>

        </div>


        {/* BUTTON */}
        <div className="flex justify-end gap-3 mt-6">

          <button
            onClick={onClose}
            className="
              px-5 py-2 rounded-xl
              bg-slate-200 hover:bg-slate-300
              font-medium
            "
          >
            ยกเลิก
          </button>


          <button
            onClick={handleSave}
            className="
              px-5 py-2 rounded-xl
              text-white font-medium
              bg-gradient-to-r from-blue-500 to-indigo-600
              hover:scale-105
              transition
            "
          >
            บันทึก
          </button>

        </div>

      </div>

    </div>
  );
}
