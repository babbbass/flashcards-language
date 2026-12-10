import "server-only";
import { inboxCards } from "@/lib/cards/visibility";
import type { InboxMove } from "@/lib/inbox/views";
import type { LanguageCode } from "@/lib/languages";
import { prisma } from "@/lib/prisma";
import { isUniqueConstraintError } from "@/lib/prisma-errors";

/** Enough for a few tabs sorting the same cards at once; past that, the error is real. */
const MAX_ATTEMPTS = 3;

type Selection = {
  code: LanguageCode;
  cardIds: string[];
  decision: Extract<InboxMove, { view: "new" }>["decision"];
};

/**
 * New cards: one `UserCard` row records the decision. LEARNING starts with
 * `discoveredAt` null: the card is shown in full once (discovery) before its first review.
 * Only cards the user can see and has not decided on yet are written, whatever ids were sent.
 *
 * A parallel request may decide on some of these cards between the read and the write:
 * `@@unique([userId, cardId])` then refuses the whole insert, so we read again and write
 * only the cards still undecided. The first decision wins.
 */
export const sortNewCards = async (
  userId: string,
  selection: Selection,
  attempt = 1,
): Promise<number> => {
  const { code, cardIds, decision } = selection;
  const cards = await prisma.card.findMany({
    where: { id: { in: cardIds }, ...inboxCards(userId, code) },
    select: { id: true },
  });
  const status = decision === "learn" ? "LEARNING" : "SKIPPED";

  try {
    const { count } = await prisma.userCard.createMany({
      data: cards.map(({ id }) => ({ userId, cardId: id, status })),
    });
    return count;
  } catch (error) {
    if (attempt < MAX_ATTEMPTS && isUniqueConstraintError(error)) {
      return sortNewCards(userId, selection, attempt + 1);
    }
    throw error;
  }
};
