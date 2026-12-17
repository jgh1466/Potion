import { describe, expect, it } from "vitest";

import { normalizeReviewContent, REVIEW_MAX_LENGTH } from "@/lib/review-content";

describe("guest drink review content", () => {
  it("trims surrounding whitespace before saving", () => {
    expect(normalizeReviewContent("  부드럽고 맛있어요.  ")).toBe("부드럽고 맛있어요.");
  });

  it("rejects an empty or whitespace-only review", () => {
    expect(() => normalizeReviewContent("   ")).toThrow("A review cannot be empty.");
  });

  it("accepts a review of exactly 100 characters", () => {
    expect(normalizeReviewContent("가".repeat(REVIEW_MAX_LENGTH))).toHaveLength(REVIEW_MAX_LENGTH);
  });

  it("rejects a review over 100 characters", () => {
    expect(() => normalizeReviewContent("가".repeat(REVIEW_MAX_LENGTH + 1))).toThrow(
      "A review cannot exceed 100 characters.",
    );
  });
});
