import { describe, expect, it } from "vitest";
import { validTiktokUrl } from "@/lib/contact/tiktok";

describe("validTiktokUrl", () => {
  it("cleans a profile link copied from the app", () => {
    expect(validTiktokUrl("https://www.tiktok.com/@globaltravelassi.16?is_from_webapp=1&sender_device=pc")).toBe("https://www.tiktok.com/@globaltravelassi.16");
    expect(validTiktokUrl("@globaltravelassi.16")).toBe("https://www.tiktok.com/@globaltravelassi.16");
  });
  it("rejects anything that is not a TikTok profile", () => {
    expect(validTiktokUrl("https://evil.example/@x")).toBe("");
    expect(validTiktokUrl("")).toBe("");
  });
});
