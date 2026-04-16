"use client";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { ListIcon, InfoIcon, PlusIcon, PaletteIcon, } from "lucide-react";
import { useMap } from "@/context/map-context";
import { Tabs, TabsList, TabsTrigger } from "../ui/tabs";

type StyleOption = { id: string; mapboxStyle: string; };

const MAP_STYLES: StyleOption[] = [
  { id: "map", mapboxStyle: "streets-v12" },
  { id: "satellite", mapboxStyle: "satellite-streets-v12" },
  { id: "terrain", mapboxStyle: "outdoors-v12" },
  { id: "light", mapboxStyle: "light-v11" },
  { id: "dark", mapboxStyle: "dark-v11" },
];

export default function MapStyles() {
  const { map } = useMap();
  const router = useRouter();
  const [currentStyleIndex, setCurrentStyleIndex] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true) }, []);

  useEffect(() => {
    if (!map || !mounted) return;
    const style = MAP_STYLES[currentStyleIndex].mapboxStyle;
    map.setStyle(`mapbox://styles/mapbox/${style}`);
  }, [map, currentStyleIndex, mounted]);

  const handleStyleRotate = () => { setCurrentStyleIndex((prev) => (prev + 1) % MAP_STYLES.length) };
  const handleNavigation = (page: string) => { router.push(page) };
  if (!mounted) return null;

  return (
    <aside className="absolute bottom-4 left-1/2 sm:left-4 z-10 w-[90vw] sm:w-[350px] -translate-x-1/2 sm:translate-x-0 rounded-lg shadow-lg">
      <Tabs value="map" className="w-full">
        <TabsList className="bg-background w-full">
          <TabsTrigger value="info" onClick={() => handleNavigation("/info")} className="text-sm flex items-center gap-1.5 sm:px-3 sm:py-1.5" ><InfoIcon className="w-5 h-5" /><span className="truncate">Info</span></TabsTrigger>
          <TabsTrigger value="list" onClick={() => handleNavigation("/locais")} className="text-sm flex items-center gap-1.5 sm:px-3 sm:py-1.5" ><ListIcon className="w-5 h-5" /><span className="truncate">Lista</span></TabsTrigger>
          <TabsTrigger value="new" onClick={() => handleNavigation("/new")} className="text-sm flex items-center gap-1.5 sm:px-3 sm:py-1.5" ><PlusIcon className="w-5 h-5" /><span className="truncate">Reportar</span></TabsTrigger>
          <TabsTrigger value="styles" onClick={handleStyleRotate} className="text-sm flex items-center gap-1.5 sm:px-3 sm:py-1.5" ><PaletteIcon className="w-5 h-5" /><span className="truncate">Mapa</span></TabsTrigger>
        </TabsList>
      </Tabs>
    </aside>
  )
};
