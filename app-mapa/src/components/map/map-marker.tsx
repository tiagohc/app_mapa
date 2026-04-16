"use client";

import mapboxgl, { MarkerOptions } from "mapbox-gl";
import React, { useEffect, useRef } from "react";
import { useMap } from "@/context/map-context";
import { LocationFeature } from "@/lib/mapbox/utils";

type Props = {
  longitude: number;
  latitude: number;
  data: any;
  onClick?: ({
    position,
    marker,
    data,
  } : {
    position: { longitude: number; latitude: number };
    marker: mapboxgl.Marker;
    data: LocationFeature;
  }) => void;
  children?: React.ReactNode;
} & MarkerOptions;


export default function Marker({ children, latitude, longitude, data, onClick, ...props }: Props) {
  const { map } = useMap();
  const markerRef = useRef<HTMLDivElement | null>(null);
  const markerObjRef = useRef<mapboxgl.Marker | null>(null);

  const handleClick = () => {
    if (onClick && markerObjRef.current) {
      onClick({ position: { longitude, latitude }, marker: markerObjRef.current, data, });
    }
  };

  useEffect(() => {
    const markerEl = markerRef.current;
    if (!map || !markerEl) return;
    markerEl.addEventListener("click", handleClick);
    const options = { element: markerEl, ...props, };

    const markerInstance = new mapboxgl.Marker(options).setLngLat([longitude, latitude]).addTo(map);
    markerObjRef.current = markerInstance;

    return () => {
      if (markerObjRef.current) markerObjRef.current.remove();
      if (markerEl) { markerEl.removeEventListener("click", handleClick) }
      markerObjRef.current = null;
    };
  }, [map, longitude, latitude, props]);

  return (
    <div><div ref={markerRef}>{children}</div></div>
  )
};
