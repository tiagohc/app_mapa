export type SeverityType = 1 | 2 | 3;

export interface SeverityConfig {
  label: string;
  color: string;
  bgColor: string;
  hoverColor: string;
  borderColor: string;
  textColor: string;
}

export const severityConfig: Record<SeverityType, SeverityConfig> = {
  1: {
    label: "Grave",
    color: "#EAB308", // Amarelo
    bgColor: "bg-yellow-500",
    hoverColor: "hover:bg-yellow-600",
    borderColor: "border-yellow-500",
    textColor: "text-yellow-600",
  },
  2: {
    label: "Muito Grave",
    color: "#F97316", // Laranja
    bgColor: "bg-orange-500",
    hoverColor: "hover:bg-orange-600",
    borderColor: "border-orange-500",
    textColor: "text-orange-600",
  },
  3: {
    label: "Perigoso",
    color: "#EF4444", // Vermelho
    bgColor: "bg-red-500",
    hoverColor: "hover:bg-red-600",
    borderColor: "border-red-500",
    textColor: "text-red-600",
  },
};
