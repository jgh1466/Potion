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
type TabId = "food" | "drinks" | "story" | "event";

const LIKES_KEY = "potion_liked_items";

const TABS: { id: TabId; ko: string; en: string }[] = [
  { id: "food", ko: "음식", en: "Food" },
  { id: "drinks", ko: "주류/음료", en: "Liquor & Bev" },
  { id: "story", ko: "스토리", en: "Story" },
  { id: "event", ko: "Now", en: "Now" },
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
      <div className="flex items-start gap-3.5 max-[359px]:gap-2">
        <div className="flex h-[92px] w-16 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-border bg-muted text-center text-[0.7rem] text-muted-foreground max-[359px]:w-12">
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
          <div className="mt-[3px] text-[0.75rem] leading-snug tracking-tight text-muted-foreground sm:text-[0.8rem]">
            {ko
              ? `${drink.typeKo} · ${drink.abv} · ${drink.makerKo}`
              : `${drink.typeEn} · ${drink.abv} · ${drink.makerEn}`}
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
          <article aria-label="음식을 싸게 판매하는 이유">
            <SectionHeader>{ko ? "스토리" : "Story"}</SectionHeader>
            <div className="rounded-xl border border-border bg-card p-5 sm:p-7">
              <h2 className="mb-7 font-serif text-xl font-bold text-brand">음식을 싸게 판매하는 이유</h2>
              <div className="space-y-7 text-[0.95rem] leading-8 break-keep text-body-text">
                <section>
                  <h3 className="mb-2 font-bold text-foreground">1. 주․조연 구분</h3>
                  <p>음식의 구성이나 재료를 주연, 조연, 엑스트라로 나누면 많은 사람들이 생각보다 조연, 엑스트라에는 관심이 없습니다. 버려지는 가니쉬, 밑반찬(조연, 엑스트라)의 비용을 아껴, 손님이 정말 원하시는 메인 재료의 양과 질을 높이는 데 집중하여 손님들에게 이득처럼 느끼도록 하고 싶어 이렇게 구분을 했습니다.</p>
                </section>
                <section>
                  <h3 className="mb-2 font-bold text-foreground">2. 1인분</h3>
                  <p>소위 혼술바라 불리는 곳은 온전히 혼자만의 시간을 즐기기 어렵거나 연령․인원 제한이 걸리는 경우가 많고, 일반 술집은 너무 소란스럽습니다. 그렇다고 식당에서 희석식 소주만 걸들이기엔 아쉬움이 남죠. 포션은 혼자나 2~3명 소수가 와서 부담 없이 술과 음식을 즐기며 쉬어갈 수 있도록, 처음부터 메뉴를 1인분 단위로 맞췄습니다. 그러다 보니 자연스럽게 가격 대도 낮아졌습니다.</p>
                </section>
                <section>
                  <h3 className="mb-2 font-bold text-foreground">3. 식재료와 로스비용 관리</h3>
                  <p>저는 단순히 음식을 팔지 않습니다. 술과 음식을 페어링하여 즐길 수 있는 테이스팅 체험을 제공하고 있습니다. 그러다 보니 다양한 술과 그에 맞는 식재료가 준비되는데, 한 메뉴를 위해 들여온 재료는 다른 메뉴에 함께 활용하기가 어렵고 재고 관리나 폐기 부담이 커집니다. 최고급 식재료로 요리를 하게 되면 가격이 높아지고 가게 출입을 힘들게 만드는 것 같아, 최대한 합리적인 식재료를 이용해서 요리를 하고 있습니다.</p>
                </section>
                <section>
                  <h3 className="mb-2 font-bold text-foreground">4. 비주류 상권, 업종</h3>
                  <p>지금 이 글을 보시는 사람들이 경주 사람인지 타지 여행객인지 모르겠지만 여기 상권은 황리단길에 밀려 젊은 사람은 없고 나이든 어르신과 외국인 노동자들이 많습니다. 경주 사람도 잘 안 오는 비주류 상권에 주류도 희석식 소주, 맥주, 와인, 위스키 등에 밀려 사람들이 선호하지 않는 주류, 전통주입니다. 비주류 상권에 비주류 업종. 제가 여기서 살아남으려면 비교적 저렴한 안주로 진입장벽을 낮춰 일단 들어오시게 하고, 그때 양조장에서 운영하는 술집이라는 전문성을 보이는 방법이라고 생각해서 안주를 저렴하게 판매하고 있습니다. 안주 가격이 가벼운 만큼, 평소 접하기 어렵던 전통주나 희귀한 술도 한 번쯤 부담 없이 도전해 보셨으면 하는 마음도 담았습니다.</p>
                </section>
                <section>
                  <h3 className="mb-2 font-bold text-foreground">5. 경기의 악화</h3>
                  <p>이건 말해 뭐하겠습니까? 뉴스만 봐도 많은 회사들이 적자를 보고 젊은 친구들마저 희망퇴직을 권유받으면 회사 사장이든 직원이든 각자의 자리에서 버티느라 지친 날, 적어도 한 끼만큼은 좋은 술과 음식 앞에서 긴장을 풀고 여유를 느끼며 기분이 조금이나마 풀리셨으면 좋겠다는 마음으로 가격을 낮췄습니다.</p>
                </section>
                <p>※ 손님들이 가장 많이 하는 질문으로 “왜 이렇게 안주를 싸게 파냐”고 물어보십니다. 이렇게 많은 이유와 전략, 생각이 있는데 말로 설명하기에는 너무 길어 글로 적어봤습니다. 이거 외에도 술을 선정하는 방법, 어떻게 레시피를 짜는지, 매장의 분위기 등 저와 손님들이 모두 만족하는 곳이 되었으면 좋겠기 때문에 하나하나 허투루 생각하고 만들지 않았습니다. 포션에 머무시는 시간만큼은 잠시 쉬어가며, 여러분의 오늘의 마무리가 안녕(安寧)하시기를 바랍니다.<br />긴 글을 읽어 주셔서 감사합니다.</p>
              </div>
            </div>
          </article>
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

      </main>
    </div>
  );
}
