"use client";

import L from "leaflet";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";

const markerIcon = L.divIcon({ className: "", html: '<div class="map-pin">🥣</div>', iconSize: [38, 38], iconAnchor: [19, 38], popupAnchor: [0, -38] });

export function LeafletMap({ latitude, longitude, name }: { latitude: number; longitude: number; name: string }) {
  return <MapContainer center={[latitude, longitude]} zoom={17} scrollWheelZoom={false} aria-label={`Hartă interactivă: ${name}`}><TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"/><Marker position={[latitude, longitude]} icon={markerIcon}><Popup><strong>{name}</strong><br/>Strada Movilei, Galați</Popup></Marker></MapContainer>;
}
