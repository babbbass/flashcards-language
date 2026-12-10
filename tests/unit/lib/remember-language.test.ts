/** @jest-environment node */
import { requireUser } from "@/lib/auth/current-user";
import { prisma } from "@/lib/prisma";
import { rememberLanguage } from "@/lib/user/remember-language";

jest.mock("server-only", () => ({}));
jest.mock("@/lib/auth/current-user", () => ({ requireUser: jest.fn() }));
jest.mock("@/lib/prisma", () => ({ prisma: { user: { update: jest.fn() } } }));

const givenUser = (lastLanguageCode: string | null, uiLanguage: string | null) =>
  jest.mocked(requireUser, { shallow: true }).mockResolvedValue({
    id: "user-1",
    nativeLanguage: "fr",
    timezone: "Europe/Paris",
    reviewDirection: "FORWARD",
    createdAt: new Date(0),
    updatedAt: new Date(0),
    lastLanguageCode,
    uiLanguage,
  });

const saved = (lastLanguageCode: string, uiLanguage: string) => ({
  where: { id: "user-1" },
  data: { lastLanguageCode, uiLanguage },
});

describe("rememberLanguage", () => {
  it("makes the first language opened the interface language", async () => {
    givenUser(null, null);

    await expect(rememberLanguage("es")).resolves.toBe("es");

    expect(prisma.user.update).toHaveBeenCalledWith(saved("es", "es"));
  });

  it("keeps the interface language when the user studies another one", async () => {
    givenUser("es", "es");

    await expect(rememberLanguage("en")).resolves.toBe("es");

    expect(prisma.user.update).toHaveBeenCalledWith(saved("en", "es"));
  });

  it("writes nothing when nothing changed", async () => {
    givenUser("en", "fr");

    await expect(rememberLanguage("en")).resolves.toBe("fr");

    expect(prisma.user.update).not.toHaveBeenCalled();
  });
});
