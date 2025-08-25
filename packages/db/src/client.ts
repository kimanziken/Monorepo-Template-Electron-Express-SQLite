import 'dotenv/config';
import { drizzle } from 'drizzle-orm/libsql';
import { createClient } from '@libsql/client';
import path from 'path';
import fs from 'fs';

function findMonorepoRoot(startDir: string = process.cwd()): string {
  let currentDir = startDir;

  while (currentDir !== path.dirname(currentDir)) {
    // Look for pnpm-workspace.yaml as indicator of monorepo root
    if (fs.existsSync(path.join(currentDir, 'pnpm-workspace.yaml'))) {
      return currentDir;
    }
    currentDir = path.dirname(currentDir);
  }

  return process.cwd(); // fallback to current working directory
}

const getDatabasePath = () => {
  const dbPath = process.env.DB_FILE_NAME;
  console.log("env url: ", dbPath)
  if (!dbPath) {
    // Default fallback
    const monorepoRoot = findMonorepoRoot();
    console.log("monorepo root: ", monorepoRoot)
    return path.join(monorepoRoot, 'local.db');
  }

  // If absolute path (Docker), use as-is
  if (path.isAbsolute(dbPath)) {
    console.log("is absolute path: ", dbPath)
    return dbPath;
  }

  // If relative path, resolve from monorepo root
  const monorepoRoot = findMonorepoRoot();
  console.log("monorepo root: ", monorepoRoot)
  console.log("resolved to: ", path.resolve(monorepoRoot, dbPath))
  return path.resolve(monorepoRoot, dbPath);
};

const resolvedPath = getDatabasePath();

console.log("final pathL: ", resolvedPath)
const dbUrl = `file:${resolvedPath}`;

console.log(`📁 Database path: ${resolvedPath}`);

const client = createClient({ url: dbUrl });
export const database = drizzle({ client });