import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import { DrinkReviews } from "@/components/drink-reviews";
import { drinksData, foodsData, type Drink, type DrinkCategory } from "@/lib/menu-data";
import { drinkImages } from "@/lib/drink-images";
import { cn } from "@/lib/utils";
import partnerLogo from "@/assets/now/logo.jpg.asset.json";

const TITLE = "POTION | 경주 전통주 바 & 양조장";
const DESCRIPTION =
  "경주의 시간과 발효의 깊이를 한 잔에 담습니다. POTION의 음식, 전통주, 칵테일 메뉴판 (한국어 / English).";

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): { tab?: string; lang?: string } => ({
    ...(search["tab"] === "now" ? { tab: "now" } : {}),
    ...(search["lang"] === "en" ? { lang: "en" } : {}),
  }),
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

type Lang = "ko" | "en";
type TabId = "food" | "drinks" | "story" | "event" | "secret";

const LIKES_KEY = "potion_liked_items";

const TABS: { id: TabId; ko: string; en: string }[] = [
  { id: "food", ko: "음식", en: "Food" },
  { id: "drinks", ko: "주류/음료", en: "Liquor & Bev" },
  { id: "story", ko: "스토리", en: "Story" },
  { id: "event", ko: "Now", en: "Now" },
  { id: "secret", ko: "비밀의 방", en: "Secret Room" },
];

const DRINK_SECTIONS: {
  key: DrinkCategory;
  navKo: string;
  navEn: string;
  titleKo: string;
  titleEn: string;
}[] = [
  { key: "takju", navKo: "탁주", navEn: "Takju", titleKo: "탁주", titleEn: "Takju (Makgeolli)" },
  {
    key: "yakju",
    navKo: "청·약주",
    navEn: "Cheong·Yakju",
    titleKo: "청·약주",
    titleEn: "Cheongju & Yakju",
  },
  { key: "soju", navKo: "소주", navEn: "Soju", titleKo: "소주", titleEn: "Soju" },
  {
    key: "spirits",
    navKo: "증류주",
    navEn: "Spirits",
    titleKo: "증류주",
    titleEn: "Distilled Spirits",
  },
];

const SPECIALS = [
  {
    ko: "허브 하이볼",
    en: "Herb Highball",
    abv: "ABV 7.5%",
    price: "10,000원",
    descKo:
      "단맛은 덜어내고, 인삼주 특유의 쌉싸름함과 매장에서 직접 뽑아낸 허브의 아로마를 산뜻하게 채운 드라이 하이볼.",
    descEn:
      "A dry highball cutting back on sweetness, balancing ginseng bitterness with house-infused herbal aroma.",
    tagsKo: ["#드라이", "#씁쓸함", "#허브", "#인삼"],
    tagsEn: ["#Dry", "#Bitter", "#Herb", "#Ginseng"],
  },
  {
    ko: "오유와리 (삼해소주)",
    en: "Oyuwari (Samhae Soju)",
    abv: "ABV 22.5%",
    price: "10,000원",
    descKo:
      "22.5도의 강한 타격감이 부드럽게 풀리면서, 마치 따뜻하고 진한 곡물 누룽지 차나 감칠맛 좋은 전통 차를 마시는 듯한 포근함을 줍니다.",
    descEn:
      "Softens a bold 22.5% spirit base into a comforting, warm cup reminiscent of rich roasted grain or traditional tea.",
    tagsKo: ["#누룽지", "#구수", "#감칠"],
    tagsEn: ["#ScorchedRice", "#Nutty", "#Umami"],
  },
];

const cardClass = "mb-3 rounded-xl border border-border bg-card p-4";
const priceClass = "whitespace-nowrap text-right text-[0.96rem] font-bold text-brand";

function SectionHeader({ children, note }: { children: string; note?: string }) {
  return (
    <div className="mb-3.5 flex flex-wrap items-baseline gap-x-2 border-b-2 border-foreground pb-1.5">
      <h2 className="font-serif text-[1.18rem] font-bold">{children}</h2>
      {note ? <span className="text-[0.76rem] text-muted-foreground">{note}</span> : null}
    </div>
  );
}

function Tags({ tags }: { tags: string[] }) {
  return (
    <div className="mt-2.5 flex flex-wrap gap-[5px]">
      {tags.map((tag) => (
        <span
          key={tag}
          className="rounded-md bg-secondary px-2 py-[3px] text-[0.76rem] text-secondary-foreground"
        >
          {tag}
        </span>
      ))}
    </div>
  );
}

function DrinkCard({
  drink,
  lang,
  liked,
  onToggleLike,
}: {
  drink: Drink;
  lang: Lang;
  liked: boolean;
  onToggleLike: () => void;
}) {
  const [open, setOpen] = useState(false);
  const ko = lang === "ko";

  return (
    <div className={cardClass}>
      <div className="flex items-start gap-3.5">
        <div className="flex h-[92px] w-16 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-border bg-muted text-center text-[0.7rem] text-muted-foreground">
          {drinkImages[drink.id] ? (
            <img
              src={drinkImages[drink.id]}
              alt={ko ? drink.ko : drink.en}
              width={64}
              height={92}
              loading="lazy"
              className="h-full w-full object-contain p-1"
            />
          ) : (
            "POTION"
          )}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <div className="text-[1.05rem] font-bold">{ko ? drink.ko : drink.en}</div>
              <div className="mt-[3px] text-[0.8rem] text-muted-foreground">
                {ko
                  ? `${drink.typeKo} · ${drink.abv} · ${drink.makerKo}`
                  : `${drink.typeEn} · ${drink.abv} · ${drink.makerEn}`}
              </div>
            </div>
            <div className={priceClass}>
              Bottle {drink.bottle}
              {drink.glass ? (
                <span className="block text-[0.78rem] font-medium text-muted-foreground">
                  Glass {drink.glass}
                </span>
              ) : null}
            </div>
          </div>
          <Tags tags={ko ? drink.tagsKo : drink.tagsEn} />
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between gap-2.5 border-t border-border pt-2.5">
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="cursor-pointer rounded-lg border border-border bg-transparent px-[11px] py-[5px] text-[0.8rem] font-semibold hover:bg-secondary"
        >
          {ko ? "한 줄 평가" : "One-line Reviews"} {open ? "▴" : "▾"}
        </button>
        <button
          type="button"
          aria-pressed={liked}
          onClick={onToggleLike}
          className={cn(
            "inline-flex cursor-pointer items-center gap-[5px] rounded-full border px-3 py-[5px] text-[0.82rem] font-semibold transition-all duration-150",
            liked ? "border-brand bg-brand-soft text-brand" : "border-border bg-card",
          )}
        >
          👍 {ko ? "추천" : "Recommend"} <span>{liked ? drink.likes + 1 : drink.likes}</span>
        </button>
      </div>

      {open ? <DrinkReviews drinkId={drink.id} lang={lang} /> : null}
    </div>
  );
}

function Index() {
  const search = Route.useSearch();
  const [entered, setEntered] = useState(search.tab === "now");
  const [lang, setLang] = useState<Lang>(search.lang === "en" ? "en" : "ko");
  const [tab, setTab] = useState<TabId>(search.tab === "now" ? "event" : "food");
  const [likes, setLikes] = useState<Record<string, boolean>>({});
  const ko = lang === "ko";

  useEffect(() => {
    try {
      const stored: unknown = JSON.parse(window.localStorage.getItem(LIKES_KEY) ?? "{}");
      if (stored && typeof stored === "object") setLikes(stored as Record<string, boolean>);
    } catch {
      // ignore unreadable saved likes
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const toggleLike = (id: string) => {
    setLikes((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      try {
        window.localStorage.setItem(LIKES_KEY, JSON.stringify(next));
      } catch {
        // storage unavailable: the like still shows for this visit
      }
      return next;
    });
  };

  const enter = (next: Lang) => {
    setLang(next);
    setEntered(true);
    window.scrollTo(0, 0);
  };

  const switchTab = (next: TabId) => {
    setTab(next);
    window.scrollTo(0, 0);
  };

  if (!entered) {
    return (
      <section className="bg-intro flex min-h-screen flex-col items-center justify-center px-5 py-8 text-center">
        <div className="mb-3 text-[0.78rem] font-bold tracking-[0.14em] text-brand uppercase">
          GYEONGJU BREWERY & BAR
        </div>
        <h1 className="mb-4 font-serif text-[2.2rem] font-bold tracking-[0.06em]">POTION</h1>
        <p className="mb-8 max-w-[420px] text-[0.95rem] break-keep text-greeting">
          경주의 시간과 발효의 깊이를 한 잔에 담습니다.
          <br />
          원하시는 언어를 선택해 주세요.
          <br />
          <br />
          <span className="text-[0.86rem] text-muted-foreground">
            Crafted fermentation and Korean traditional liquors in Gyeongju.
            <br />
            Please select your preferred language.
          </span>
        </p>
        <div className="flex w-full max-w-[340px] gap-3">
          <button
            type="button"
            onClick={() => enter("ko")}
            className="flex-1 cursor-pointer rounded-xl border border-primary bg-primary px-4 py-3.5 text-[0.95rem] font-bold text-primary-foreground transition-all duration-200 hover:opacity-90"
          >
            한국어
          </button>
          <button
            type="button"
            onClick={() => enter("en")}
            className="flex-1 cursor-pointer rounded-xl border border-primary bg-card px-4 py-3.5 text-[0.95rem] font-bold text-foreground transition-all duration-200 hover:opacity-90"
          >
            English
          </button>
        </div>
      </section>
    );
  }

  return (
    <div className="bg-intro min-h-screen pb-20">
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[720px] items-center justify-between px-4 pt-3 pb-2">
          <button
            type="button"
            onClick={() => setEntered(false)}
            className="cursor-pointer font-serif text-[1.25rem] font-bold tracking-[0.05em]"
          >
            POTION
          </button>
          <div className="flex overflow-hidden rounded-[20px] border border-border bg-card">
            {(["ko", "en"] as const).map((l) => (
              <button
                key={l}
                type="button"
                aria-pressed={lang === l}
                onClick={() => setLang(l)}
                className={cn(
                  "cursor-pointer px-2.5 py-1 text-[0.76rem] font-semibold",
                  lang === l ? "bg-brand text-brand-foreground" : "text-muted-foreground",
                )}
              >
                {l === "ko" ? "한국어" : "EN"}
              </button>
            ))}
          </div>
        </div>

        <nav className="no-scrollbar mx-auto flex max-w-[720px] overflow-x-auto border-t border-border">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              aria-current={tab === t.id ? "page" : undefined}
              onClick={() => switchTab(t.id)}
              className={cn(
                "flex-[1_0_auto] cursor-pointer border-b-2 px-3.5 py-2.5 text-[0.88rem] font-semibold whitespace-nowrap",
                tab === t.id
                  ? "border-brand text-foreground"
                  : "border-transparent text-muted-foreground",
              )}
            >
              {ko ? t.ko : t.en}
            </button>
          ))}
        </nav>

        {tab === "drinks" ? (
          <div className="no-scrollbar mx-auto flex max-w-[720px] gap-1.5 overflow-x-auto border-t border-border bg-surface-warm px-4 pt-2 pb-2.5">
            {[
              ...DRINK_SECTIONS.map((s) => ({ key: s.key as string, ko: s.navKo, en: s.navEn })),
              { key: "special", ko: "칵테일·음료", en: "Cocktail·Bev" },
            ].map((s) => (
              <a
                key={s.key}
                href={`#sec-${s.key}`}
                className="shrink-0 rounded-full border border-border bg-card px-3 py-[5px] text-[0.8rem] font-medium hover:bg-primary hover:text-primary-foreground"
              >
                {ko ? s.ko : s.en}
              </a>
            ))}
          </div>
        ) : null}
      </header>

      <main className="mx-auto max-w-[720px] px-4 py-[18px]">
        {tab === "food" ? (
          <div>
            <SectionHeader>{ko ? "안주 & 한 병 세트" : "Dishes & Bottle Combos"}</SectionHeader>
            {foodsData.map((f) => (
              <div key={f.ko} className={cardClass}>
                <div className="flex items-start justify-between gap-2">
                  <div className="text-[1.05rem] font-bold">{ko ? f.ko : f.en}</div>
                  <div className={priceClass}>{f.price}</div>
                </div>
                <div className="mt-[9px] flex items-center justify-between gap-2 rounded-lg bg-brand-soft px-[11px] py-2 text-[0.82rem]">
                  <span className="font-semibold text-brand">{ko ? f.comboKo : f.comboEn}</span>
                  <span className={priceClass}>{f.comboPrice}</span>
                </div>
                <p className="mt-2 text-[0.85rem] text-body-text">{ko ? f.descKo : f.descEn}</p>
              </div>
            ))}
          </div>
        ) : null}

        {tab === "drinks" ? (
          <div>
            {DRINK_SECTIONS.map((s, i) => (
              <section
                key={s.key}
                id={`sec-${s.key}`}
                className={cn("scroll-mt-[145px]", i === 0 ? "mt-1" : "mt-7")}
              >
                <SectionHeader>{ko ? s.titleKo : s.titleEn}</SectionHeader>
                {drinksData[s.key].map((d) => (
                  <DrinkCard
                    key={d.id}
                    drink={d}
                    lang={lang}
                    liked={Boolean(likes[d.id])}
                    onToggleLike={() => toggleLike(d.id)}
                  />
                ))}
              </section>
            ))}

            <section id="sec-special" className="mt-7 scroll-mt-[145px]">
              <SectionHeader note={ko ? "1인당 1잔 한정 판매" : "Limited to 1 Glass per Person"}>
                {ko ? "칵테일 & 음료" : "Cocktails & Beverages"}
              </SectionHeader>
              {SPECIALS.map((s) => (
                <div key={s.ko} className={cardClass}>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="text-[1.05rem] font-bold">{ko ? s.ko : s.en}</div>
                      <div className="mt-[3px] text-[0.8rem] text-muted-foreground">
                        {s.abv}
                      </div>
                    </div>
                    <div className={priceClass}>{s.price}</div>
                  </div>
                  <p className="mt-2 text-[0.85rem] text-body-text">{ko ? s.descKo : s.descEn}</p>
                  <Tags tags={ko ? s.tagsKo : s.tagsEn} />
                </div>
              ))}
              <div className={cardClass}>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-[1.05rem] font-bold">{ko ? "음료" : "Beverages"}</div>
                    <div className="mt-[3px] text-[0.8rem] text-muted-foreground">
                      {ko
                        ? "콜라, 제로콜라, 사이다, 제로사이다, 토닉워터, 탄산수"
                        : "Coke, Zero Coke, Sprite, Zero Sprite, Tonic Water, Sparkling Water"}
                    </div>
                  </div>
                  <div className={priceClass}>2,500원</div>
                </div>
              </div>
            </section>
          </div>
        ) : null}

        {tab === "story" ? (
          <div className="mb-4 rounded-[14px] border border-border bg-card px-5 py-[22px]">
            <h2 className="mb-2.5 font-serif text-[1.15rem] font-bold">
              {ko ? "포션(POTION)이 전하고 싶은 이야기" : "The Story of POTION"}
            </h2>
            <p className="text-[0.9rem] text-body-text">
              {ko ? "준비중입니다." : "Coming soon."}
            </p>
          </div>
        ) : null}

        {tab === "event" ? (
          <div>
            <SectionHeader>Now</SectionHeader>
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <Link to="/now/sangsang-gomtang" search={lang === "en" ? { lang: "en" } : {}}
                className="overflow-hidden rounded-xl border border-border bg-card transition-shadow hover:shadow-md focus-visible:outline-2 focus-visible:outline-ring"
                aria-label={ko ? "상상곰탕 할인 자세히 보기" : "View Sangsang Gomtang discount"}>
                <img src={partnerLogo.url} alt={ko ? "상상곰탕 로고" : "Sangsang Gomtang logo"}
                  width={993} height={996} fetchPriority="high" className="aspect-square w-full object-contain" />
                <div className="border-t border-border p-3 sm:p-4">
                  <span className="inline-block rounded-full bg-brand-soft px-2.5 py-1 text-xs font-semibold text-brand">{ko ? "할인" : "Discount"}</span>
                  <h3 className="mt-2 text-base font-bold">{ko ? "상상곰탕" : "Sangsang Gomtang"}</h3>
                </div>
              </Link>
            </div>
          </div>
        ) : null}

        {tab === "secret" ? (
          <div className="rounded-2xl bg-ink px-5 py-12 text-center text-ink-foreground">
            <h3 className="mb-2.5 font-serif text-[1.3rem] font-bold tracking-[0.04em]">
              {ko ? "🔒 비밀의 방" : "🔒 The Secret Room"}
            </h3>
            <p className="mx-auto max-w-[380px] text-[0.88rem] text-ink-muted">
              {ko ? "준비중입니다." : "Coming soon."}
            </p>
          </div>
        ) : null}
      </main>
    </div>
  );
}
