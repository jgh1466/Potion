import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";

import {
  addDrinkReview,
  drinkReviewsQueryKey,
  getDrinkReviews,
} from "@/lib/drink-reviews";
import { REVIEW_MAX_LENGTH } from "@/lib/review-content";

export function DrinkReviews({ drinkId, lang }: { drinkId: string; lang: "ko" | "en" }) {
  const [content, setContent] = useState("");
  const queryClient = useQueryClient();
  const ko = lang === "ko";
  const queryKey = drinkReviewsQueryKey(drinkId);
  const reviewsQuery = useQuery({
    queryKey,
    queryFn: () => getDrinkReviews(drinkId),
  });
  const reviewMutation = useMutation({
    mutationFn: (value: string) => addDrinkReview(drinkId, value),
    onSuccess: async () => {
      setContent("");
      await queryClient.invalidateQueries({ queryKey });
    },
  });

  const canSubmit =
    content.trim().length > 0 && content.length <= REVIEW_MAX_LENGTH && !reviewMutation.isPending;

  return (
    <div className="mt-3 rounded-lg bg-surface-note p-3 text-[0.84rem] text-body-text">
      <div className="mb-2 flex items-center justify-between gap-2">
        <div className="text-[0.8rem] font-bold text-brand">
          {ko ? "손님 한 줄 평가" : "Guest One-line Reviews"}
        </div>
        {reviewsQuery.data ? (
          <span className="text-[0.72rem] text-muted-foreground">
            {reviewsQuery.data.length}
            {ko ? "개" : ""}
          </span>
        ) : null}
      </div>

      {reviewsQuery.isPending ? (
        <p className="py-2 text-muted-foreground">{ko ? "평가를 불러오는 중..." : "Loading reviews..."}</p>
      ) : reviewsQuery.isError ? (
        <div className="py-2">
          <p className="text-muted-foreground">
            {ko ? "평가를 불러오지 못했어요." : "Could not load reviews."}
          </p>
          <button
            type="button"
            onClick={() => void reviewsQuery.refetch()}
            className="mt-2 cursor-pointer font-semibold text-brand underline underline-offset-2"
          >
            {ko ? "다시 불러오기" : "Try again"}
          </button>
        </div>
      ) : reviewsQuery.data.length === 0 ? (
        <p className="py-2 text-muted-foreground">
          {ko ? "첫 한 줄 평가를 남겨 주세요." : "Be the first to leave a one-line review."}
        </p>
      ) : (
        <ul className="divide-y divide-border">
          {reviewsQuery.data.map((review) => (
            <li key={review.id} className="py-2 first:pt-0 last:pb-0">
              <p className="break-words whitespace-pre-wrap">{review.content}</p>
            </li>
          ))}
        </ul>
      )}

      <form
        className="mt-3 border-t border-border pt-3"
        onSubmit={(event) => {
          event.preventDefault();
          if (canSubmit) reviewMutation.mutate(content);
        }}
      >
        <label htmlFor={`review-${drinkId}`} className="mb-1.5 block text-[0.78rem] font-semibold">
          {ko ? "한 줄 평가 남기기" : "Leave a one-line review"}
        </label>
        <textarea
          id={`review-${drinkId}`}
          value={content}
          onChange={(event) => {
            setContent(event.target.value);
            if (reviewMutation.isError) reviewMutation.reset();
          }}
          rows={2}
          maxLength={REVIEW_MAX_LENGTH}
          placeholder={ko ? "이 술은 어땠나요? 100자 이내로 남겨 주세요." : "How was this drink? Up to 100 characters."}
          className="w-full resize-none rounded-lg border border-border bg-card px-3 py-2 text-[0.84rem] text-foreground placeholder:text-muted-foreground focus:outline-hidden focus:ring-2 focus:ring-ring"
        />
        <div className="mt-1.5 flex items-center justify-between gap-3">
          <span className="text-[0.7rem] text-muted-foreground">
            {content.length}/{REVIEW_MAX_LENGTH}
          </span>
          <button
            type="submit"
            disabled={!canSubmit}
            className="cursor-pointer rounded-lg bg-brand px-3 py-1.5 text-[0.76rem] font-semibold text-primary-foreground disabled:cursor-not-allowed disabled:opacity-50"
          >
            {reviewMutation.isPending ? (ko ? "남기는 중..." : "Posting...") : ko ? "평가 남기기" : "Post Review"}
          </button>
        </div>
        <div aria-live="polite">
          {reviewMutation.isError ? (
            <p role="alert" className="mt-2 text-[0.76rem] text-destructive">
              {ko
                ? "평가를 저장하지 못했어요. 잠시 후 다시 시도해 주세요."
                : "Could not save your review. Please try again shortly."}
            </p>
          ) : null}
        </div>
      </form>
    </div>
  );
}
