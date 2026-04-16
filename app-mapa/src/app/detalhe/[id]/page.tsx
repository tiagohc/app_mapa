import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, CheckCircle2, Info } from "lucide-react";
import { customPoints } from "@/data/customPoints";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { severityConfig } from "@/types/severity";
import { Separator } from "@/components/ui/separator";


export default async function DetalhePage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const ponto = customPoints.find((p) => p.properties.mapbox_id === id);
    if (!ponto) return notFound();
    const { properties } = ponto;
    const severityType = properties.severityType || 1;
    const config = severityConfig[severityType];

    return (
        <main className="max-w-xl mx-auto p-4">
            <div className="flex items-center justify-between mb-4">
                <h1 className="text-2xl font-bold truncate">{properties.name}</h1>
                <a href={`/?popup=${properties.mapbox_id}`} className={buttonVariants({ variant: "outline", size: "sm" }) + " mb-0"}><ArrowLeft className="h-4 w-4 mr-1.5" />Voltar</a>
            </div>
            {properties.imageUrl && ( <div className="mb-4 rounded-lg overflow-hidden aspect-square bg-muted"><Image src={properties.imageUrl} alt={properties.name} width={600} height={600} className="w-full h-full object-cover" priority /></div>)}
            <div className="text-sm text-muted-foreground flex items-center justify-between">
                <Badge variant="outline" className={`border-2 ${config.borderColor} text-muted-foreground h-7 px-4`}>{config.label}</Badge>
                <div>{properties.coordinates.latitude}, {properties.coordinates.longitude}</div>
            </div>
            <p className="text-muted-foreground mb-2 mt-2">{properties.place_formatted}</p>
            <p className="mb-4">{properties.description}</p>
            <Separator className="my-4" />
            <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span className="font-medium">Data de Criação:</span>
                    <span className="text-muted-foreground">
                        {properties.createdAt ? new Date(properties.createdAt).toLocaleDateString('pt-PT') : 'Não especificada'}
                    </span>
                </div>
                
                <div className="flex items-center gap-2 text-sm">
                    <Info className="h-4 w-4 text-muted-foreground" />
                    <span className="font-medium">Estado:</span>
                    <span className="text-muted-foreground">
                        {properties.resolved ? "Resolvido" : "Pendente"}
                    </span>
                </div>
                
                {properties.resolved && properties.resolvedAt && (
                    <div className="flex items-center gap-2 text-sm">
                        <CheckCircle2 className="h-4 w-4 text-muted-foreground" />
                        <span className="font-medium">Resolvido em:</span>
                        <span className="text-muted-foreground">
                            {new Date(properties.resolvedAt).toLocaleDateString('pt-PT')}
                        </span>
                    </div>
                )}
            </div>
        </main>
    );
}
