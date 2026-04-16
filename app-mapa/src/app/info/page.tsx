import { ArrowLeft } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";

export default function InfoPage() {
  return (
    <div className="max-w-2xl mx-auto py-8 px-4">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Informação</h1>
        <Link href="/" className="mb-0">
          <button type="button" className={buttonVariants({ variant: "outline", size: "sm" })}>
            <ArrowLeft className="h-4 w-4 mr-1.5" />Voltar
          </button>
        </Link>
      </div>
      
      <div className="space-y-6">
        <section>
          <Image src="/logo.svg" alt="Logo" width={200} height={200} className="mx-auto mb-4" />
          <h2 className="text-xl font-semibold mb-3">Sobre a Aplicação</h2>
          <p className="text-muted-foreground leading-relaxed">
            Esta aplicação permite reportar e visualizar problemas na via pública, como buracos, 
            tampas de esgoto abertas e outros perigos que necessitam de atenção.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">Como Usar</h2>
          <ul className="space-y-2 text-muted-foreground">
            <li>• <strong>Info:</strong> Informação sobre a aplicação</li>
            <li>• <strong>Lista:</strong> Todos os locais em formato de lista</li>
            <li>• <strong>Reportar:</strong> Reporte um novo problema</li>
            <li>• <strong>Mapa:</strong> Alternar entre visualizações do mapa</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">Níveis de Gravidade</h2>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-yellow-500"></div>
              <span className="font-medium">Alerta</span>
              <span className="text-muted-foreground text-sm">- Atenção recomendada</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-orange-500"></div>
              <span className="font-medium">Grave</span>
              <span className="text-muted-foreground text-sm">- Requer atenção urgente</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-red-500"></div>
              <span className="font-medium">Perigoso</span>
              <span className="text-muted-foreground text-sm">- Perigo iminente</span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
