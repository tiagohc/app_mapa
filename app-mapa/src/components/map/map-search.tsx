"use client";
import { cn } from "@/lib/utils";
import { useState, useEffect } from "react";
import { severityConfig } from "@/types/severity";
import { customPoints } from "@/data/customPoints";
import { useMap } from "@/context/map-context";
import { useDebounce } from "@/hooks/useDebounce";
import { LocationFeature } from "@/lib/mapbox/utils";
import { Zap, X } from "lucide-react";
import { LocationMarker } from "../location-marker";
import { LocationPopup } from "../location-popup";
import { Command, CommandInput, CommandList, CommandEmpty, CommandGroup, CommandItem } from "@/components/ui/command";

export default function MapSearch() {
  const { map } = useMap();
  const [ query, setQuery ] = useState("");
  const [ displayValue, setDisplayValue ] = useState("");
  const [ results, setResults ] = useState<LocationFeature[]>([]);
  const [ isOpen, setIsOpen ] = useState(false);
  const [ selectedLocation, setSelectedLocation ] = useState<LocationFeature | null>(null);
  const [ selectedLocations, setSelectedLocations ] = useState<LocationFeature[]>([]);
  const debouncedQuery = useDebounce(query, 200);

  useEffect(() => {
    if (typeof window === "undefined" || !map) return;
    const params = new URLSearchParams(window.location.search);
    const popupId = params.get("popup");
    if (popupId) {
      const ponto = customPoints.find((p) => p.properties.mapbox_id === popupId);
      if (ponto && ponto.geometry?.coordinates) {
        setSelectedLocation(ponto);
        setSelectedLocations([ponto]);
        map.flyTo({ center: ponto.geometry.coordinates, zoom: 14, speed: 4, duration: 1000, essential: true, });
      }
    }
  }, [map]);

  useEffect(() => {
    if (!debouncedQuery.trim()) {
      setResults([]);
      setIsOpen(false);
      return;
    }

    const filtered = customPoints.filter((p) =>
      p.properties.name.toLowerCase().includes(debouncedQuery.trim().toLowerCase())
    );
    setResults(filtered);
    setIsOpen(true);
  }, [debouncedQuery]);

  const handleInputChange = (value: string) => {
    setQuery(value);
    setDisplayValue(value);
  };


  const handleSelect = (location: LocationFeature) => {
    if (map && location.geometry?.coordinates) {
      const coordinates = location.geometry.coordinates;
      map.flyTo({ center: coordinates, zoom: 14, speed: 4, duration: 1000, essential: true, });
      setDisplayValue(location.properties.name);
      setSelectedLocations([location]);
      setSelectedLocation(location);
      setResults([]);
      setIsOpen(false);
    }
  };

  const handleMarkerClick = (location: LocationFeature) => {
    handleSelect(location);
  };

  const clearSearch = () => {
    setQuery("");
    setDisplayValue("");
    setResults([]);
    setIsOpen(false);
    setSelectedLocation(null);
    setSelectedLocations([]);
  };

  return (
    <>
      <section className="absolute top-4 left-1/2 sm:left-4 z-10 w-[90vw] sm:w-[350px] -translate-x-1/2 sm:translate-x-0 rounded-lg shadow-lg">
        <Command className="rounded-lg">
          <div className={cn("w-full flex items-center justify-between px-3 gap-1",isOpen && "border-b")}>
            <CommandInput placeholder="Procurar Locais..." value={displayValue} onValueChange={handleInputChange} className="flex-1" />
            {displayValue && (<X className="size-4 shrink-0 text-gray-400 cursor-pointer hover:text-gray-600 transition-colors fill-gray-400 hover:fill-gray-600" onClick={clearSearch} />)}
          </div>
          {isOpen && (
            <CommandList className="max-h-60 overflow-y-auto">
              {!query.trim() ? null : results.length === 0 ? (
                <CommandEmpty className="py-6 text-center">
                  <div className="flex flex-col items-center justify-center space-y-1">
                    <p className="text-sm font-medium">Local não encontrado!</p>
                    <p className="text-xs text-muted-foreground">Tente um termo de pesquisa diferente
                    </p>
                  </div>
                </CommandEmpty>
              ) : (
                <CommandGroup>
                  {results.map((location) => {
                    const severityType = location.properties.severityType || 1;
                    const config = severityConfig[severityType];
                    return (
                      <CommandItem
                        key={location.properties.mapbox_id}
                        onSelect={() => handleSelect(location)}
                        value={`${location.properties.name} ${location.properties.mapbox_id}`}
                        className="flex items-center py-3 px-2 cursor-pointer hover:bg-accent rounded-md"
                      >
                        <div className="flex items-center space-x-2">
                          <div className={`${config.bgColor} p-1.5 rounded-full`}><Zap className="h-4 w-4 text-white fill-white" /></div>
                          <div className="flex flex-col">
                            <span className="text-sm font-medium truncate max-w-[270px]">{location.properties.name}</span>
                            <span className="text-xs text-muted-foreground truncate max-w-[270px]">{location.properties.place_formatted}</span>
                          </div>
                        </div>
                      </CommandItem>
                    );
                  })}
                </CommandGroup>
              )}
            </CommandList>
          )}
        </Command>
      </section>
      {map && (
        <>
          {selectedLocations.map((location: any) => (
            <LocationMarker key={location.properties.mapbox_id} location={location} onClick={handleMarkerClick} />
          ))}
          {customPoints.map((location: any) => (
            <LocationMarker key={location.properties.mapbox_id} location={location} onClick={handleMarkerClick}/>
          ))}
        </>
      )}

      {selectedLocation && (
        <LocationPopup
          location={selectedLocation}
          onClose={() => {
            setSelectedLocation(null);
            if (typeof window !== "undefined") {
              const url = new URL(window.location.href);
              url.searchParams.delete("popup");
              window.history.replaceState({}, '', url.toString());
            }
          }}
        />
      )}
    </>
  )
};
