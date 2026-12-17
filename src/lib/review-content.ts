export const REVIEW_MAX_LENGTH = 100;

export function normalizeReviewContent(value: string): string {
  const content = value.trim();

  if (content.length === 0) {
    throw new Error("A review cannot be empty.");
  }
  if (content.length > REVIEW_MAX_LENGTH) {
    throw new Error(`A review cannot exceed ${REVIEW_MAX_LENGTH} characters.`);
  }

  return content;
}
