import { z } from 'zod';

export const RetailerSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  city: z.string().min(1),
  state: z.string().length(2),
  neighborhood: z.string().optional(),
  channelType: z.enum(['Adega', 'Distribuidora', 'Supermercado', 'Conveniência', 'Evento']),
  whatsapp: z.string().optional(),
  instagram: z.string().optional(),
  verified: z.boolean(),
});

export type Retailer = z.infer<typeof RetailerSchema>;

/**
 * Lista de pontos de venda oficiais.
 * REGRA 09 / Seção 11 (Página 05): Nenhum estabelecimento fictício foi inserido.
 * O proprietário pode adicionar revendedores reais verificados neste array estruturado
 * ou conectar uma fonte externa sem reconstruir a interface.
 */
export const VERIFIED_RETAILERS: Retailer[] = [];
