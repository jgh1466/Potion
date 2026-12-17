import { createFileRoute, Link } from "@tanstack/react-router";

import logo from "@/assets/now/logo.jpg.asset.json";
import interior from "@/assets/now/interior.jpg.asset.json";
import soup from "@/assets/now/soup.png.asset.json";
import beef from "@/assets/now/beef-pancake.jpg.asset.json";
import menu from "@/assets/now/menu.png.asset.json";

export const Route = createFileRoute("/now/sangsang-gomtang")({
  validateSearch: (search: Record<string, unknown>): { lang?: string } =>
    search["lang"] === "en" ? { lang: "en" } : {},
  head: () => ({ meta: [
    { title: "상상곰탕 할인 | POTION Now" },
    { name: "description", content: "상상곰탕의 메뉴, 위치와 POTION 암호 할인 안내. 경상북도 경주시 원화로 248 1층." },
    { property: "og:title", content: "상상곰탕 할인 | POTION Now" },
    { property: "og:description", content: "상상곰탕에서 암호를 말하면 2,000원 할인. 메뉴와 찾아오시는 길을 확인하세요." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: PartnerDetail,
});

function PartnerDetail() {
  const { lang } = Route.useSearch();
  const ko = lang !== "en";
  const address = "경상북도 경주시 원화로 248 1층";
  const key = import.meta.env["VITE_LOVABLE_CONNECTOR_GOOGLE_MAPS_BROWSER_KEY"];
  const mapUrl = `https://www.google.com/maps/embed/v1/place?key=${key}&q=${encodeURIComponent(address)}&language=${ko ? "ko" : "en"}`;

  return (
    <div className="bg-intro min-h-screen pb-16">
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[720px] items-center justify-between px-4 py-3">
          <Link to="/" search={{ tab: "now", ...(lang === "en" ? { lang: "en" } : {}) }}
            className="rounded-lg px-2 py-1.5 text-sm font-semibold text-brand hover:bg-secondary">← {ko ? "Now 목록" : "Back to Now"}</Link>
          <span className="font-serif text-lg font-bold tracking-wider">POTION</span>
        </div>
      </header>
      <main className="mx-auto max-w-[720px] px-4 py-5">
        <article className="overflow-hidden rounded-2xl border border-border bg-card">
          <div className="flex items-center gap-4 p-5">
            <img src={logo.url} alt={ko ? "상상곰탕 로고" : "Sangsang Gomtang logo"} width={993} height={996} className="size-20 shrink-0 rounded-lg object-contain" />
            <div>
              <span className="rounded-full bg-brand-soft px-2.5 py-1 text-xs font-semibold text-brand">{ko ? "할인" : "Discount"}</span>
              <h1 className="mt-2 font-serif text-2xl font-bold">{ko ? "상상곰탕" : "Sangsang Gomtang"}</h1>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2 px-4">
            <img src={interior.url} alt={ko ? "상상곰탕 매장 내부" : "Sangsang Gomtang interior"} width={960} height={1280} fetchPriority="high" className="aspect-[3/4] w-full rounded-lg object-cover" />
            <img src={soup.url} alt={ko ? "상상곰탕 한우곰탕" : "Korean beef soup"} width={1230} height={1278} className="aspect-[3/4] w-full rounded-lg object-cover" />
            <img src={beef.url} alt={ko ? "상상곰탕 육전" : "Beef pancakes"} width={1023} height={1280} loading="lazy" className="col-span-2 aspect-[4/3] w-full rounded-lg object-cover" />
          </div>
          <section className="px-4 pt-6" aria-label={ko ? "상상곰탕 메뉴" : "Sangsang Gomtang menu"}>
            <h2 className="mb-3 font-serif text-lg font-bold">{ko ? "메뉴" : "Menu"}</h2>
            <img src={menu.url} alt={ko ? "상상곰탕 메뉴판: 맑은 한우곰탕 특 16,000원, 맑은 한우곰탕 12,000원, 한우 소고기 뭇국 12,000원, 미니 육전 15,000원, 육전 한판 28,000원, 음료 2,000원, 소주 4,000원, 맥주 5,000원, 공기밥 추가 1,000원" : "Menu: special beef soup ₩16,000; beef soup ₩12,000; beef radish soup ₩12,000; mini beef pancakes ₩15,000; beef pancake platter ₩28,000; soft drinks ₩2,000; soju ₩4,000; beer ₩5,000; extra rice ₩1,000"}
              width={904} height={1280} loading="lazy" className="h-auto w-full rounded-lg" />
          </section>
          <section className="p-4 pt-6">
            <h2 className="mb-3 font-serif text-lg font-bold">{ko ? "찾아오시는 길" : "Find us"}</h2>
            {key ? <iframe title={ko ? "상상곰탕 Google 지도" : "Sangsang Gomtang Google Map"} src={mapUrl}
              width="640" height="300" loading="lazy" allowFullScreen referrerPolicy="strict-origin-when-cross-origin"
              className="h-[300px] w-full rounded-xl border border-border" /> :
              <p className="rounded-lg bg-muted p-4 text-sm">{ko ? "Google 지도 연결이 필요합니다." : "Google Maps connection required."}</p>}
            <p className="mt-3 text-sm text-body-text">{ko ? "주소: " : "Address: "}{address}</p>
            <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`} target="_blank" rel="noopener noreferrer"
              className="mt-2 inline-block text-sm font-semibold text-brand underline underline-offset-4">{ko ? "Google 지도에서 열기 ↗" : "Open in Google Maps ↗"}</a>
          </section>
          <section className="m-4 mt-1 rounded-xl border border-border bg-brand-soft p-5">
            <h2 className="font-serif text-lg font-bold text-brand">{ko ? "암호를 말하면 2,000원 할인" : "Say the password for ₩2,000 off"}</h2>
            <p className="mt-3 text-sm text-body-text">{ko ? "암호" : "Password"}</p>
            <p className="mt-1 text-2xl font-bold text-brand" lang="ru">Спасибо.</p>
            <p className="mt-3 text-sm text-body-text">{ko ? "암호는 주기적으로 수정됩니다." : "The password changes periodically."}</p>
          </section>
        </article>
      </main>
    </div>
  );
}