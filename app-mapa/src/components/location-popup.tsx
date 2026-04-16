import { LocationFeature } from "@/lib/mapbox/utils";
import { LocateIcon, Navigation, ExternalLink, } from "lucide-react";
import { Separator } from "./ui/separator";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import Popup from "./map/map-popup";
import { severityConfig } from "@/types/severity";

type LocationPopupProps = {
  location: LocationFeature;
  onClose?: () => void;
};

export function LocationPopup({ location, onClose }: LocationPopupProps) {
  if (!location) return null;
  const { properties, geometry } = location;
  const name = properties?.name || "Unknown Location";
  const imageUrl = (properties as any)?.imageUrl;
  const lat = geometry?.coordinates?.[1] || properties?.coordinates?.latitude;
  const lng = geometry?.coordinates?.[0] || properties?.coordinates?.longitude;
  const severityType = properties?.severityType || 1;
  const config = severityConfig[severityType];

  return (
    <Popup
      latitude={lat}
      longitude={lng}
      onClose={onClose}
      offset={15}
      closeButton={true}
      closeOnClick={false}
      className="location-popup"
      focusAfterOpen={false}
    >
      <div className="w-[300px] sm:w-[350px]">
        {imageUrl && (<div className="mb-3 rounded-lg overflow-hidden aspect-video bg-muted"><img src={imageUrl} alt={name} className="w-full h-full object-cover" loading="lazy" /></div>)}
        <div className="flex items-center gap-3 mb-2"><h3 className="font-medium text-base truncate">{name}</h3></div>
        <Badge variant="outline" className={`border-2 ${config.borderColor} text-muted-foreground mb-1 h-7 px-4`}>{config.label}</Badge>
        <Separator className="my-3" />
        <div className="grid grid-cols-2 gap-2">
          <Button variant="outline" size="sm" className="flex items-center justify-center" onClick={() => {window.open( `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`, "_blank" ) }}><Navigation className="h-4 w-4 mr-1.5" />Direções</Button>
          <Button variant="outline" size="sm" className="flex items-center justify-center" onClick={() => {window.location.assign(`/detalhe/${properties.mapbox_id}`)}}><ExternalLink className="h-4 w-4 mr-1.5" />Ver detalhe</Button>
        </div>
        <div className="mt-3 pt-2 border-t text-xs text-muted-foreground">
          <div className="flex justify-between items-center">
            <span className="truncate max-w-[170px]">{lat.toFixed(4)}, {lng.toFixed(4)}</span>
          </div>
        </div>
      </div>
    </Popup>
  );
}
