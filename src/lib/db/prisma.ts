import { PrismaClient } from "@prisma/client";
import { PrismaD1 } from "@prisma/adapter-d1";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

function getLocalPrisma(): PrismaClient {
  if (!globalForPrisma.prisma) {
    globalForPrisma.prisma = new PrismaClient({
      log: process.env.NODE_ENV === "development" ? ["warn", "error"] : ["error"],
    });
  }
  return globalForPrisma.prisma;
}

function getActivePrismaClient(): PrismaClient {
  // Khi chạy trên Cloudflare Workers, lấy D1 binding từ @opennextjs/cloudflare
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const { getCloudflareContext } = require("@opennextjs/cloudflare");
    const ctx = getCloudflareContext?.();
    if (ctx?.env?.DB) {
      const adapter = new PrismaD1(ctx.env.DB);
      return new PrismaClient({ adapter } as any);
    }
  } catch {
    // Không ở trong Cloudflare Worker context -> dùng SQLite local
  }
  return getLocalPrisma();
}

export const prisma = new Proxy({} as PrismaClient, {
  get(_target, prop) {
    const client = getActivePrismaClient() as any;
    const value = client[prop];
    return typeof value === "function" ? value.bind(client) : value;
  },
});

export default prisma;
