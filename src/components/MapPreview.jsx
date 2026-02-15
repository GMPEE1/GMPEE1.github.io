import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";

export default function MapPreview() {

  const position = [13.7563, 100.5018]; // Bangkok

  return (
    <div className="relative rounded-2xl overflow-hidden h-48 shadow-md">

      <MapContainer
        center={position}
        zoom={13}
        scrollWheelZoom={false}
        className="h-full w-full z-0"
      >

        <TileLayer
          attribution='© OpenStreetMap'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <Marker position={position}>
          <Popup>
            Bangkok, Thailand
          </Popup>
        </Marker>

      </MapContainer>

      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">

        <button
          className="pointer-events-auto bg-primary text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:scale-105 transition"
          onClick={() => {
            window.open(
              "https://www.google.com/maps/search/%E0%B9%82%E0%B8%A3%E0%B8%87%E0%B9%81%E0%B8%A3%E0%B8%A1/@13.7783302,100.4162401,12z?entry=ttu&g_ep=EgoyMDI2MDIxMS4wIKXMDSoASAFQAw%3D%3D",
              "_blank"
            );
          }}
        >
          เปิดใน Google Maps
        </button>

      </div>

    </div>
  );
}
