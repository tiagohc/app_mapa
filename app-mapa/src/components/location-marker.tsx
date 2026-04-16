import { LocationFeature } from "@/lib/mapbox/utils";
import { Zap } from "lucide-react";
import Marker from "./map/map-marker";
import { severityConfig } from "@/types/severity";

interface LocationMarkerProps {
  location: LocationFeature;
  onClick: (data: LocationFeature) => void;
}

export function LocationMarker({ location, onClick }: LocationMarkerProps) {
  const severityType = location.properties.severityType || 1;
  const config = severityConfig[severityType];
  
  return (
    <Marker
      longitude={location.geometry.coordinates[0]}
      latitude={location.geometry.coordinates[1]}
      data={location}
      onClick={({ data }: { data: LocationFeature }) => {
        onClick(data);
      }}
    >
      <div 
        className={`rounded-full flex items-center justify-center transform transition-all duration-200 text-white shadow-lg size-8 cursor-pointer hover:scale-110 ${config.bgColor} ${config.hoverColor}`}
      >
        <Zap className="stroke-[2.5px] size-4.5 fill-white" />
      </div>
    </Marker>
  );
}
