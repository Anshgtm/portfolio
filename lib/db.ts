import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../generated/prisma/client';

const globalDatabase = globalThis as typeof globalThis & { inquiryDatabase?: PrismaClient };

export function database() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) return undefined;

  globalDatabase.inquiryDatabase ??= new PrismaClient({
    adapter: new PrismaPg({ connectionString, max: 2, connectionTimeoutMillis: 5000 }),
  });
  return globalDatabase.inquiryDatabase;
}
