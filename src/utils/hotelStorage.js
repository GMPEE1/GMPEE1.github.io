import HotelsData from "@/data/Hotels";

const STORAGE_KEY = "hotels";


// โหลดข้อมูล
export function getHotels() {

  const data = localStorage.getItem(STORAGE_KEY);

  // ถ้าไม่มี → ใช้ข้อมูลจาก Hotels.js
  if (!data) {

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(HotelsData)
    );

    return HotelsData;
  }

  return JSON.parse(data);
}


// บันทึก
export function saveHotels(hotels) {

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(hotels)
  );

  window.dispatchEvent(
    new Event("hotelsUpdated")
  );
}


// เพิ่ม
export function createHotel(hotel) {

  const hotels = getHotels();

  const newHotel = {
    ...hotel,
    id: Date.now()
  };

  const updated = [...hotels, newHotel];

  saveHotels(updated);
}


// แก้ไข
export function updateHotel(updatedHotel) {

  const hotels = getHotels();

  const updated = hotels.map(h =>
    h.id === updatedHotel.id
      ? updatedHotel
      : h
  );

  saveHotels(updated);
}


// ลบ
export function deleteHotel(id) {

  const hotels = getHotels();

  const updated = hotels.filter(
    h => h.id !== id
  );

  saveHotels(updated);
}

export function addHotel(newHotel) {

  const hotels = getHotels();

  const hotelWithId = {
    ...newHotel,
    id: Date.now()
  };

  const newHotels = [...hotels, hotelWithId];

  saveHotels(newHotels);

}
