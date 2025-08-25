import 'dotenv/config';
import { defineConfig } from "drizzle-kit";

// Use different database paths based on environment
const getDbPath = () => {
  if (process.env.NODE_ENV === 'production' && process.env.DB_FILE_NAME?.includes('/app/data/')) {
    return process.env.DB_FILE_NAME; // Docker path
  }
  return process.env.DB_FILE_NAME || "./local.db"; // Development path
};

export default defineConfig({
  dialect: "sqlite",
  schema: ["./packages/db/src/schemas/*.sql.ts"],
  out: "./packages/db/migrations",
  dbCredentials: {
    url: getDbPath(),
  },
  casing: "snake_case",
});