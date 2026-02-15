import React, { useState } from "react"
import { useNavigate } from "react-router-dom"
import Swal from "sweetalert2"
import BG1 from "../../assets/BG1.jpg"
import LINE from "../../assets/LINE.png"
import GOOGLE from "../../assets/GOOGLE.png"
import FACEBOOK from "../../assets/FACEBOOK.png"
import APPLE from "../../assets/APPLE.png"

const Login_Register = () => {

  const [email, setEmail] = useState("");

  const navigate = useNavigate();
  
  const mockUsers = [
    {
      email:"admin@email.com",
      role:"admin",
    },
    {
      email:"user@email.com",
      role:"user",
    },
    {
      email:"student@email.com",
      role:"user",
    },
  ];

  const handleLogin = (e) => {
    e.preventDefault();

    const foundUser = mockUsers.find(
      (user) => user.email === email
    );

    if (foundUser) {
      localStorage.setItem("user", JSON.stringify(foundUser));

      if (foundUser.role === "user") {
        Swal.fire({
          icon: "success",
          title: "เข้าสู่ระบบสำเร็จ",
          text: "ยินดีต้อนรับเข้าสู่ระบบ",
          timer: 1500,
          showConfirmButton: false,
        }).then(() => {
          navigate("/");
        });
      } else {
        Swal.fire({
          icon: "success",
          title: "เข้าสู่ระบบสำเร็จ (Admin)",
          timer: 1500,
          showConfirmButton: false,
        }).then(() => {
          navigate("/admin");
        });
      }
    } else {
      Swal.fire({
        icon: "error",
        title: "ไม่พบผู้ใช้งาน",
        text: "ไม่มีบัญชีนี้อยู่ในระบบ",
      });
    }
  };

  return (
    <div
      className="h-screen w-full bg-cover bg-center flex items-center justify-center"
      style={{ backgroundImage: `url(${BG1})` }}
    >
      <div className="box-content size-130 shadow-xl p-6 rounded-md bg-white">
        <form onSubmit={handleLogin}
          className="h-full flex flex-col">
          <div className="space-y-5">
            <p className="text-4xl font-bold text-center text-black mb-10">
              เข้าสู่ระบบหรือสร้างบัญชีผู้ใช้
            </p>
            
            <button
              type="button"
              className="w-full flex items-center justify-center gap-3 bg-[#06C755] text-white h-12 rounded-full"
            >
              <img src={LINE} alt="LINE" className="w-8 rounded-full"/>
              เข้าสู่ระบบด้วย LINE
            </button>

            <button
              type="button"
              className="w-full flex items-center justify-center gap-3 bg-blue-600 text-white h-12 rounded-full"
            >
              <img src={GOOGLE} alt="GOOGLE" className="w-8 rounded-full"/>
              เข้าสู่ระบบด้วย Google
            </button>

            <button
              type="button"
              className="w-full flex items-center justify-center gap-3 bg-white border border-blue-500 text-blue-600 h-12 rounded-full"
            >
              <img src={FACEBOOK} alt="FACEBOOK" className="w-8 rounded-full"/>
              เข้าสู่ระบบด้วย Facebook
            </button>

            <button
              type="button"
              className="w-full flex items-center justify-center gap-3 bg-black text-white h-12 rounded-full"
            >
              <img src={APPLE} alt="APPLE" className="w-8 rounded-full"/>
              เข้าสู่ระบบด้วย Apple
            </button>
          </div>
          <div className="mt-5">
            <hr />
          </div>
          <div className="mt-auto space-y-3">
            <p className="text-black text-left text-2xl">อีเมล</p>
            <input
              className="border w-full h-12 bg-white rounded-lg px-3 text-black pl-5"
              name="email"
              type="email"
              placeholder="id@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <button
              className="w-full h-12 bg-blue-500 text-white rounded-full hover:bg-blue-600"
              name="submit"
              type="submit"
            >
              ดำเนินการต่อ
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Login_Register
