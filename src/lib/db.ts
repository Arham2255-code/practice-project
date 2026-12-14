import { PrismaClient } from "@prisma/client";

// One shared database connection (avoids opening a new one on every code reload in development).
const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };
export const db = globalForPrisma.prisma ?? new PrismaClient();
if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = db;
