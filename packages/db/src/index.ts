import type { NodePgDatabase } from "drizzle-orm/node-postgres";
import type * as schema from "./schema";

export type Database = NodePgDatabase<typeof schema>;


export { alias } from "drizzle-orm/pg-core";
export * from "drizzle-orm/sql";
export * from "./dtos";
