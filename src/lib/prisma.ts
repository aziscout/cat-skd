import { PrismaClient } from '@prisma/client';

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

function getPrismaClient(): PrismaClient {
  if (!globalForPrisma.prisma) {
    globalForPrisma.prisma = new PrismaClient({
      log: process.env.NODE_ENV === 'development' ? ['error', 'warn'] : ['error'],
    });
  }
  return globalForPrisma.prisma;
}

const IGNORED_PROPS = new Set<string | symbol>([
  'then',
  'catch',
  'finally',
  '__esModule',
  'default',
  '$$typeof',
  'toJSON',
  'inspect',
  'constructor',
]);

/**
 * Lazy Proxy agar new PrismaClient() hanya diinisialisasi saat query runtime,
 * bukan saat Next.js memeriksa ekspor/konfigurasi route ketika build di Vercel.
 */
export const prisma = new Proxy({} as PrismaClient, {
  get(_target, prop) {
    if (typeof prop === 'symbol' || IGNORED_PROPS.has(prop)) {
      return undefined;
    }
    const client = getPrismaClient();
    const value = Reflect.get(client, prop, client);
    return typeof value === 'function' ? value.bind(client) : value;
  },
});
