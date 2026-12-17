CREATE TABLE public.drink_reviews (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  drink_id text NOT NULL CHECK (char_length(drink_id) BETWEEN 1 AND 80),
  content text NOT NULL CHECK (char_length(btrim(content)) BETWEEN 1 AND 100),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX drink_reviews_drink_id_created_at_id_idx
  ON public.drink_reviews (drink_id, created_at DESC, id DESC);

GRANT SELECT, INSERT ON public.drink_reviews TO anon, authenticated;
GRANT ALL ON public.drink_reviews TO service_role;

ALTER TABLE public.drink_reviews ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read drink reviews"
  ON public.drink_reviews FOR SELECT TO anon, authenticated
  USING (true);

CREATE POLICY "Anyone can leave a short drink review"
  ON public.drink_reviews FOR INSERT TO anon, authenticated
  WITH CHECK (
    char_length(drink_id) BETWEEN 1 AND 80
    AND char_length(btrim(content)) BETWEEN 1 AND 100
  );