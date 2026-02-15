import React, { useState, useRef, useEffect } from "react";
import { DateRange } from "react-date-range";
import { format } from "date-fns";
import th from "date-fns/locale/th";
import { createPortal } from "react-dom";

import {
  MapPin,
  CalendarDays,
  Users,
  Search
} from "lucide-react";

export default function SearchBar() {

  // button refs
  const calendarBtnRef = useRef(null);
  const guestBtnRef = useRef(null);

  // popup refs
  const calendarPopupRef = useRef(null);
  const guestPopupRef = useRef(null);

  // popup position
  const [calendarPos, setCalendarPos] = useState({ top: 0, left: 0 });
  const [guestPos, setGuestPos] = useState({ top: 0, left: 0 });

  // open state
  const [openCalendar, setOpenCalendar] = useState(false);
  const [openGuest, setOpenGuest] = useState(false);

  // date state
  const [range, setRange] = useState([
    {
      startDate: new Date(),
      endDate: new Date(),
      key: "selection",
    },
  ]);

  // guest state
  const [room, setRoom] = useState(1);
  const [adult, setAdult] = useState(1);
  const [child, setChild] = useState(0);

  // close popup when click outside
  useEffect(() => {

    function handleClickOutside(e) {

      // calendar
      if (
        calendarBtnRef.current &&
        !calendarBtnRef.current.contains(e.target) &&
        calendarPopupRef.current &&
        !calendarPopupRef.current.contains(e.target)
      ) {
        setOpenCalendar(false);
      }

      // guest
      if (
        guestBtnRef.current &&
        !guestBtnRef.current.contains(e.target) &&
        guestPopupRef.current &&
        !guestPopupRef.current.contains(e.target)
      ) {
        setOpenGuest(false);
      }

    }

    document.addEventListener("mousedown", handleClickOutside);

    return () =>
      document.removeEventListener("mousedown", handleClickOutside);

  }, []);

  // open calendar
  function openCalendarPopup() {

    const rect =
      calendarBtnRef.current.getBoundingClientRect();

    setCalendarPos({
      top: rect.bottom + window.scrollY + 8,
      left: rect.left + window.scrollX,
    });

    setOpenCalendar(true);
    setOpenGuest(false);
  }

  // open guest
  function openGuestPopup() {

    const rect =
      guestBtnRef.current.getBoundingClientRect();

    setGuestPos({
      top: rect.bottom + window.scrollY + 8,
      left: rect.left + window.scrollX,
    });

    setOpenGuest(true);
    setOpenCalendar(false);
  }

  const formattedDate =
    `${format(range[0].startDate, "dd MMM yyyy", { locale: th })} - ${
      format(range[0].endDate, "dd MMM yyyy", { locale: th })
    }`;

  // counter component
  function Counter({ value, setValue, min = 0 }) {

    return (
      <div className="flex items-center gap-3">

        <button
          onClick={() =>
            value > min && setValue(value - 1)
          }
          className="w-8 h-8 flex items-center justify-center rounded-full border hover:bg-blue-500 hover:text-white transition"
        >
          −
        </button>

        <span className="w-6 text-center font-semibold">
          {value}
        </span>

        <button
          onClick={() =>
            setValue(value + 1)
          }
          className="w-8 h-8 flex items-center justify-center rounded-full border hover:bg-blue-500 hover:text-white transition"
        >
          +
        </button>

      </div>
    );

  }

  return (

    <>
      {/* Search Bar */}
      <div className="flex items-center gap-3 bg-white p-3 rounded-2xl shadow-xl w-fit">

        {/* location */}
        <div className="flex items-center gap-2 border rounded-xl px-4 py-2 w-56 focus-within:ring-2 focus-within:ring-blue-500">

          <MapPin size={18} className="text-gray-400" />

          <input
            type="text"
            placeholder="ไปเที่ยวไหนดี?"
            className="outline-none w-full"
          />

        </div>

        {/* calendar */}
        <div
          ref={calendarBtnRef}
          onClick={openCalendarPopup}
          className="flex items-center gap-2 border rounded-xl px-4 py-2 cursor-pointer hover:border-blue-500 min-w-[275px] whitespace-nowrap"
        >

          <CalendarDays size={18} className="text-gray-400" />

          {formattedDate}

        </div>

        {/* guest */}
        <div
          ref={guestBtnRef}
          onClick={openGuestPopup}
          className="flex items-center gap-2 border rounded-xl px-4 py-2 cursor-pointer hover:border-blue-500 min-w-[230px]"
        >

          <Users size={18} className="text-gray-400" />

          {room} ห้อง · ผู้ใหญ่ {adult} · เด็ก {child}

        </div>

        {/* search button */}
        <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-xl font-semibold transition">

          <Search size={18} />

          ค้นหา

        </button>

      </div>


      {/* Calendar Popup */}
      {openCalendar &&
        createPortal(

          <div
            ref={calendarPopupRef}
            style={{
              position: "absolute",
              top: calendarPos.top,
              left: calendarPos.left,
              zIndex: 9999,
            }}
            className="bg-white rounded-2xl shadow-2xl p-4"
          >

            <DateRange
              editableDateInputs
              onChange={(item) =>
                setRange([item.selection])
              }
              moveRangeOnFirstSelection={false}
              ranges={range}
              months={2}
              direction="horizontal"
              minDate={new Date()}
              locale={th}
            />

          </div>,

          document.body

        )
      }


      {/* Guest Popup */}
      {openGuest &&
        createPortal(

          <div
            ref={guestPopupRef}
            style={{
              position: "absolute",
              top: guestPos.top,
              left: guestPos.left,
              zIndex: 9999,
            }}
            className="bg-white rounded-2xl shadow-2xl p-5 w-72 space-y-4"
          >

            <div className="flex justify-between items-center">
              ห้อง
              <Counter
                value={room}
                setValue={setRoom}
                min={1}
              />
            </div>

            <div className="flex justify-between items-center">
              ผู้ใหญ่
              <Counter
                value={adult}
                setValue={setAdult}
                min={1}
              />
            </div>

            <div className="flex justify-between items-center">
              เด็ก
              <Counter
                value={child}
                setValue={setChild}
                min={0}
              />
            </div>

          </div>,

          document.body

        )
      }

    </>
  );

}
