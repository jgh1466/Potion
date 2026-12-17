import { supabase } from "@/integrations/supabase/client";
import { normalizeReviewContent } from "@/lib/review-content";

export type DrinkReview = {
  id: string;
  content: string;
};

export function drinkReviewsQueryKey(drinkId: string) {
  return ["drink-reviews", drinkId] as const;
}

export async function getDrinkReviews(drinkId: string): Promise<DrinkReview[]> {
  const { data, error } = await supabase
    .from("drink_reviews")
    .select("id, content")
    .eq("drink_id", drinkId)
    .order("created_at", { ascending: false })
    .order("id", { ascending: false })
    .limit(50);

  if (error) throw error;
  return data;
}

export async function addDrinkReview(drinkId: string, value: string): Promise<void> {
  const content = normalizeReviewContent(value);
  const { error } = await supabase.from("drink_reviews").insert({ drink_id: drinkId, content });

  if (error) throw error;
}
