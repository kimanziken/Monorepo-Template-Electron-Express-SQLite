import { createInsertSchema, createSelectSchema } from "drizzle-zod";
import { product as productSchema } from "../../schema";
import z from "zod";

export const selectProductSchema = createSelectSchema(productSchema);
export const getProductResponseSchema = z.object({
  product: selectProductSchema,
});
export const insertProductSchema =
  createInsertSchema(productSchema);


export type GetProductResponseDto = z.infer<typeof getProductResponseSchema>;
export type CreateProductDto = z.infer<typeof insertProductSchema>