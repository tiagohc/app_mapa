"use client";

import { useRef } from "react";
import MapProvider from "@/lib/mapbox/provider";
import MapStyles from "@/components/map/map-styles";
import MapSearch from "@/components/map/map-search";

export default function Home() {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  return (
  <div className="w-screen h-screen">
      <div id="map-container" ref={mapContainerRef} className="absolute inset-0 h-full w-full" />
      <MapProvider mapContainerRef={mapContainerRef} initialViewState={{ longitude: -9.219493, latitude: 39.433023, zoom: 15 }}>
        <MapSearch />
        <MapStyles />
      </MapProvider>
    </div>
  );
}
