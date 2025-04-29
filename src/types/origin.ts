
import { z } from "zod";

export const originSchema = z.object({
  id: z.string().optional(),
  supplier: z.string().min(2, "Nome do fornecedor é obrigatório"),
  country: z.string().min(2, "País é obrigatório"),
  local: z.string().min(2, "Local é obrigatório"),
  boarding: z.string().min(2, "Embarque é obrigatório"),
  address: z.string().min(2, "Endereço é obrigatório"),
  incoterm: z.string().min(2, "Incoterm é obrigatório"),
  currency: z.string().min(1, "Moeda é obrigatória"),
  destination: z.string().min(2, "Destino é obrigatório"),
});

export type Origin = z.infer<typeof originSchema>;
