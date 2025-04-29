
import { z } from "zod";

// Bid form schema
export const bidFormSchema = z.object({
  // GENERAL
  supplier: z.string().min(1, "Fornecedor é obrigatório"),
  country: z.string().min(1, "País é obrigatório"),
  local: z.string().min(1, "Local é obrigatório"),
  incoterm: z.string().min(1, "Incoterm é obrigatório"),
  originAirport: z.string().min(1, "Aeroporto de origem é obrigatório"),
  destination: z.string().min(1, "Destino é obrigatório"),
  currency: z.string().min(1, "Moeda é obrigatória"),
  departureFrequency: z.string().min(1, "Frequência de partida é obrigatória"),
  departureDays: z.string().min(1, "Dias de partida são obrigatórios"),
  transitTimeInland: z.string().min(1, "Tempo de trânsito terrestre é obrigatório"),
  transitTimeFreight: z.string().min(1, "Tempo de trânsito de frete é obrigatório"),
  transitTimeDTA: z.string().min(1, "Tempo de trânsito DTA é obrigatório"),
  totalTransitTime: z.string().min(1, "Tempo total de trânsito é obrigatório"),
  freeTime: z.string().min(1, "Tempo livre é obrigatório"),
  
  // INTERNATIONAL FREIGHT
  currency2: z.string().min(1, "Moeda é obrigatória"),
  minimum: z.string().min(1, "Mínimo é obrigatório"),
  fuelPerKg: z.string().min(1, "Combustível por kg é obrigatório"),
  weight0To45: z.string().min(1, "Peso 0-45kg é obrigatório"),
  weight46To100: z.string().min(1, "Peso 46-100kg é obrigatório"),
  weight101To300: z.string().min(1, "Peso 101-300kg é obrigatório"),
  weight301To500: z.string().min(1, "Peso 301-500kg é obrigatório"),
  weight501To1000: z.string().min(1, "Peso 501-1000kg é obrigatório"),
  weightAbove1000: z.string().min(1, "Peso >1000kg é obrigatório"),
  
  // INLAND CHARGES
  currency3: z.string().min(1, "Moeda é obrigatória"),
  minimum2: z.string().min(1, "Mínimo é obrigatório"),
  weight0To45_2: z.string().min(1, "Peso 0-45kg é obrigatório"),
  weight46To100_2: z.string().min(1, "Peso 46-100kg é obrigatório"),
  weight101To300_2: z.string().min(1, "Peso 101-300kg é obrigatório"),
  weight301To500_2: z.string().min(1, "Peso 301-500kg é obrigatório"),
  weight501To1000_2: z.string().min(1, "Peso 501-1000kg é obrigatório"),
  weightAbove1000_2: z.string().min(1, "Peso >1000kg é obrigatório"),
  
  // ORIGIN CHARGES
  currency4: z.string().min(1, "Moeda é obrigatória"),
  airportTransferKg: z.string().min(1, "Transferência de aeroporto (kg) é obrigatória"),
  airportTransferMin: z.string().min(1, "Transferência de aeroporto (min) é obrigatória"),
  handlingPerAWB: z.string().min(1, "Manuseio por AWB é obrigatório"),
  exportSecurityKg: z.string().min(1, "Segurança de exportação (kg) é obrigatória"),
  exportSecurityMin: z.string().min(1, "Segurança de exportação (min) é obrigatória"),
  awbFeePerAWB: z.string().min(1, "Taxa AWB por AWB é obrigatória"),
  xRayPerKg: z.string().min(1, "Raio-X por kg é obrigatório"),
  xRayMin: z.string().min(1, "Raio-X mínimo é obrigatório"),
  scfPerAWB: z.string().min(1, "SCF por AWB é obrigatório"),
  scfPerWR: z.string().min(1, "SCF por WR é obrigatório"),
  ensAmsFeePerAWB: z.string().min(1, "Taxa ENS/AMS por AWB é obrigatória"),
  terminalHandlingKg: z.string().min(1, "Manuseio de terminal (kg) é obrigatório"),
  assemblyFeePerMR: z.string().min(1, "Taxa de montagem por MR é obrigatória"),
  inAndOutPerKgWeek: z.string().min(1, "Entrada e saída por kg/semana é obrigatória"),
  inAndOutMin: z.string().min(1, "Entrada e saída mínima é obrigatória"),
  
  // DESTINATION CHARGES
  destinationHandlingPerAWB: z.string().min(1, "Manuseio de destino por AWB é obrigatório"),
  admFeePerAWB: z.string().min(1, "Taxa administrativa por AWB é obrigatória"),
  collectFeePerAWBPercent: z.string().min(1, "Taxa de coleta por AWB (%) é obrigatória"),
  collectFeeMin: z.string().min(1, "Taxa de coleta mínima é obrigatória"),
  remotionPerKg: z.string().min(1, "Remoção por kg é obrigatória"),
  remotionMin: z.string().min(1, "Remoção mínima é obrigatória"),
  adValorem: z.string().min(1, "Ad Valorem (%) é obrigatório"),
  
  // ADDITIONAL
  additionalCosts: z.string().optional(),
  comments: z.string().optional(),
});

export type BidFormValues = z.infer<typeof bidFormSchema>;

export interface BidEntry {
  id: string;
  supplier: string;
  label: string;
  formData: BidFormValues;
}

export interface SupplierData {
  id: string;
  supplier: string;
  country: string;
  local: string;
  boarding: string;
  address: string;
  incoterm: string;
  currency: string;
  destination: string;
}
