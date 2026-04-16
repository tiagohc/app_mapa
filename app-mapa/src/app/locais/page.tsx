
import React from "react";
import { customPoints } from "../../data/customPoints";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { severityConfig } from "@/types/severity";

export default function LocaisPage() {

  return (
    <div className="max-w-xl mx-auto py-8 px-4">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Locais</h1>
        <Link href="/" className="mb-0">
          <button type="button" className={buttonVariants({ variant: "outline", size: "sm" })}>
            <ArrowLeft className="h-4 w-4 mr-1.5" />Voltar
          </button>
        </Link>
      </div>
      <ul className="space-y-4">
        {customPoints.map((point) => {
          const severityType = point.properties.severityType || 1;
          const config = severityConfig[severityType];
          
          return (
            <li key={point.properties.mapbox_id}>
              <Link href={`/detalhe/${point.properties.mapbox_id}`} className="w-full flex items-center bg-input/30 border-zinc-500 rounded-lg p-3 transition border shadow-xs hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50 outline-none">
                <Image
                  src={point.properties.imageUrl || "/images/logo.png"}
                  alt={point.properties.name}
                  width={60}
                  height={60}
                  className="object-cover w-12 h-12 min-w-[60px] min-h-[60px] max-w-[48px] max-h-[48px] rounded-md"
                />
                <div className="ml-3 flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h2 className="font-semibold text-lg text-white truncate flex-1 min-w-0">{point.properties.name}</h2>
                    <Badge variant="outline" className={`border-2 ${config.borderColor} text-muted-foreground text-xs shrink-0 h-7 px-4`}>{config.label}</Badge>
                  </div>
                  <div className="text-sm text-zinc-500 truncate mt-2">{point.properties.place_formatted}</div>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
