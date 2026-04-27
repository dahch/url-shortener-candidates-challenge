import { PrismaClient } from "@prisma/client";

export const prisma = new PrismaClient();

// Improved: from 9 combinations to ~56 trillion combinations
export function generateShortCode(): string {
  const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  const length = 6;
  let code = "";
  for (let i = 0; i < length; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return code;
}

export async function createShortUrl(original: string, shortCode: string) {
  return prisma.shortenedUrl.create({
    data: {
      original,
      shortCode,
    },
  });
}

export async function getOriginalUrl(shortCode: string) {
  const urlRecord = await prisma.shortenedUrl.findUnique({
    where: { shortCode },
  });

  if (urlRecord) {
    // Increase background clicks
    prisma.shortenedUrl.update({
      where: { shortCode },
      data: { clicks: { increment: 1 } },
    }).catch(console.error);

    return urlRecord.original;
  }
  return null;
}
