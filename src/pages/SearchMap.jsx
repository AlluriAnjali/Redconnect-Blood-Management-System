import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { useEffect } from "react";

// 🔧 Fix default marker issue
delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png",
  iconUrl:
    "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png",
});

// 🔴 Donor icon
const donorIcon = new L.Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/2966/2966485.png",
  iconSize: [30, 30],
});

// 🔵 Blood bank icon
const bankIcon = new L.Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/3177/3177361.png",
  iconSize: [30, 30],
});

const defaultCenter = [17.385044, 78.486671];

// ✅ AUTO FIT MAP TO ALL MARKERS
function FitBounds({ donors, bloodBanks }) {
  const map = useMap();

  useEffect(() => {
    const points = [];

    // 🔴 Donor points
    donors.forEach((d) => {
      if (d.lat !== null && d.lng !== null) {
        points.push([Number(d.lat), Number(d.lng)]);
      }
    });

    // 🔵 Bank points
    bloodBanks.forEach((b) => {
      if (b.lat !== null && b.lng !== null) {
        points.push([Number(b.lat), Number(b.lng)]);
      }
    });

    console.log("📍 All Points:", points);

    if (points.length > 0) {
      map.fitBounds(points, { padding: [50, 50] });
    }
  }, [donors, bloodBanks, map]);

  return null;
}

function SearchMap({ donors = [], bloodBanks = [] }) {
  console.log("🧑 Donors Map:", donors);
  console.log("🏥 Banks Map:", bloodBanks);

  return (
    <MapContainer
      center={defaultCenter}
      zoom={10}
      style={{ height: "500px", width: "100%" }}
    >
      {/* 🌍 OpenStreetMap Tiles */}
      <TileLayer
        attribution="&copy; OpenStreetMap contributors"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {/* 🔥 Auto Zoom */}
      <FitBounds donors={donors} bloodBanks={bloodBanks} />

      {/* 🔴 DONOR MARKERS */}
      {donors.map((donor) =>
        donor.lat !== null && donor.lng !== null ? (
          <Marker
            key={donor._id}
            position={[Number(donor.lat), Number(donor.lng)]}
            icon={donorIcon}
          >
            <Popup>
              <strong>🧑 Donor</strong> <br />
              {donor.name} <br />
              Blood: {donor.bloodGroup} <br />
              📍 {donor.location} <br />
              📞 {donor.phone}
            </Popup>
          </Marker>
        ) : null
      )}

      {/* 🔵 BLOOD BANK MARKERS */}
      {bloodBanks.map((bank) =>
        bank.lat !== null && bank.lng !== null ? (
          <Marker
            key={bank._id}
            position={[Number(bank.lat), Number(bank.lng)]}
            icon={bankIcon}
          >
            <Popup>
              <strong>🏥 Blood Bank</strong> <br />
              {bank.name} <br />
              📍 {bank.location} <br />
              📞 {bank.contact}
            </Popup>
          </Marker>
        ) : null
      )}
    </MapContainer>
  );
}

export default SearchMap;