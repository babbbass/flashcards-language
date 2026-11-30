import { Prisma } from "@/generated/prisma/client";

/**
 * A write refused by a unique constraint (Prisma P2002): typically two parallel requests
 * creating the same row. Callers re-read the row the other request created.
 */
export const isUniqueConstraintError = (error: unknown) =>
  error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002";
