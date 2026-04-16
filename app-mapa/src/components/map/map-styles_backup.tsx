"use client";

import React, { useEffect, useState } from "react";
import {
  ListIcon,
  MapIcon,
  MoonIcon,
  SatelliteIcon,
  SunIcon,
  TreesIcon,
} from "lucide-react";
import { useTheme } from "next-themes";
import { useRouter } from "next/navigation";

import { useMap } from "@/context/map-context";
import { Tabs, TabsList, TabsTrigger } from "../ui/tabs";
import Link from "next/link";

type StyleOption = {
  id: string;
  label: string;
  icon: React.ReactNode;
  href?: string;
};

const STYLE_OPTIONS: StyleOption[] = [
  {
    id: "streets-v12",
    label: "Map",
    icon: <MapIcon className="w-5 h-5" />,
  },
  {
    id: "satellite-streets-v12",
    label: "Satellite",
    icon: <SatelliteIcon className="w-5 h-5" />,
  },
  {
    id: "outdoors-v12",
    label: "Terrain",
    icon: <TreesIcon className="w-5 h-5" />,
  },
  {
    id: "locais",
    label: "List",
    icon: <ListIcon className="w-5 h-5" />,
    href: "/locais",
  },
];

export default function MapStyles() {
  const { map } = useMap();
  const { theme, setTheme, resolvedTheme } = useTheme();
  const router = useRouter();
  const mapStyleForTheme = (theme: string) =>
    theme === "dark" ? "dark-v11" : "light-v11";
  const [activeStyle, setActiveStyle] = useState("light-v11");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!map) return;
    if (!mounted) return;
    const style = mapStyleForTheme(resolvedTheme || theme || "light");
    map.setStyle(`mapbox://styles/mapbox/${style}`);
    setActiveStyle(style);
  }, [map, resolvedTheme, theme, mounted]);

  const handleChange = (value: string) => {
    if (value === "toggle-theme") {
      const nextTheme = (resolvedTheme || theme) === "dark" ? "light" : "dark";
      setTheme(nextTheme);
      return;
    }
    if (value === "locais") {
      router.push("/locais");
      return;
    }
    if (!map) return;
    map.setStyle(`mapbox://styles/mapbox/${value}`);
    setActiveStyle(value);
  };

  if (!mounted || !resolvedTheme) return null;

  return (
    <aside className="absolute bottom-4 left-4 z-10 flex flex-col gap-2">
      <Tabs value={activeStyle} onValueChange={handleChange}>
        <TabsList className="bg-background shadow-lg">
          {STYLE_OPTIONS.map((style) => (
            <TabsTrigger
              key={style.id}
              value={style.id}
              className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground text-sm flex items-center sm:px-3 sm:py-1.5"
            >
              {style.icon}
              <span className="hidden sm:inline">{style.label}</span>
            </TabsTrigger>
          ))}
          <TabsTrigger
            key="toggle-theme"
            value="toggle-theme"
            className="text-sm flex items-center sm:px-3 sm:py-1.5"
            aria-label="Alternar tema"
          >
            {resolvedTheme === "dark" ? (
              <SunIcon className="w-5 h-5 text-yellow-500" />
            ) : (
              <MoonIcon className="w-5 h-5 text-zinc-800" />
            )}
            <span className="hidden sm:inline">
              {resolvedTheme === "dark" ? "Light" : "Dark"}
            </span>
          </TabsTrigger>
        </TabsList>
      </Tabs>
    </aside>
  );
}
