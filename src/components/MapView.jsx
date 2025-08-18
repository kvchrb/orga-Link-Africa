"use client";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Correction de l'icône de base (sinon le marker ne s'affiche pas correctement avec Vite)
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png",
});

export default function MapView() {
  // Exemple : Lomé (Togo)
  const position = [6.1375, 1.2123];

  return (
    <div className="h-[300px] w-full rounded-md overflow-hidden shadow-md">
      <MapContainer center={position} zoom={13} className="h-full w-full">
        {/* Fond de carte (OpenStreetMap) */}
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/">OSM</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {/* Marqueur */}
        <Marker position={position}>
          <Popup>
            📍 LinkAfrica (Lomé, Togo).
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  );
}
