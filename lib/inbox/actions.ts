"use server";

import { refresh } from "next/cache";
import { z } from "zod";
import type { Prisma } from "@/generated/prisma/client";
import { requireUser } from "@/lib/auth/current-user";
import { visibleCards } from "@/lib/cards/visibility";
import { sortNewCards } from "@/lib/inbox/sort-new-cards";
import { INBOX_MOVES, INBOX_PAGE_SIZE } from "@/lib/inbox/views";
import { languageCodeSchema } from "@/lib/language-schema";
import { prisma } from "@/lib/prisma";

const inputSchema = z.object({
  code: languageCodeSchema,
  cardIds: z.array(z.string().min(1)).min(1).max(INBOX_PAGE_SIZE),
  move: z.discriminatedUnion("view", [
    z.object({ view: z.literal("new"), decision: z.enum(INBOX_MOVES.new) }),
    z.object({ view: z.literal("skipped"), decision: z.enum(INBOX_MOVES.skipped) }),
  ]),
});

export type SortInboxInput = z.input<typeof inputSchema>;
type Input = z.output<typeof inputSchema>;

/** Skipped cards: learn them after all, or delete the decision to put them back in the Inbox. */
const sortSkippedCards = async (userId: string, { code, cardIds, move }: Input) => {
  const where = {
    userId,
    status: "SKIPPED",
    cardId: { in: cardIds },
    card: visibleCards(userId, code),
  } satisfies Prisma.UserCardWhereInput;
  const { count } =
    move.decision === "learn"
      ? await prisma.userCard.updateMany({ where, data: { status: "LEARNING" } })
      : await prisma.userCard.deleteMany({ where });
  return count;
};

type SortResult = { ok: true; count: number } | { ok: false };

/**
 * Inbox decisions on a selection of cards (at most one page). Returns how many cards actually
 * moved, then refreshes the page so the lists and badges follow. An invalid request (too many
 * cards, unknown move) is refused with `ok: false`, never reported as "0 cards moved".
 */
export const sortInboxCards = async (input: SortInboxInput): Promise<SortResult> => {
  const parsed = inputSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false };
  }

  const user = await requireUser();
  const { code, cardIds, move } = parsed.data;
  const count =
    move.view === "new"
      ? await sortNewCards(user.id, { code, cardIds, decision: move.decision })
      : await sortSkippedCards(user.id, parsed.data);

  refresh();
  return { ok: true, count };
};
