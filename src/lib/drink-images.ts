import andong from "@/assets/drinks/andong.png.asset.json";
import appleSpirit from "@/assets/drinks/apple_spirit.png.asset.json";
import baekryeon from "@/assets/drinks/baekryeon.png.asset.json";
import berry from "@/assets/drinks/berry.png.asset.json";
import bokdanji from "@/assets/drinks/bokdanji.png.asset.json";
import boritak from "@/assets/drinks/boritak.png.asset.json";
import donghae from "@/assets/drinks/donghae.png.asset.json";
import geumsan from "@/assets/drinks/geumsan.png.asset.json";
import goryangjuOak from "@/assets/drinks/goryangju_oak.png.asset.json";
import goryangjuRed from "@/assets/drinks/goryangju_red.png.asset.json";
import gyeongjuBeopju from "@/assets/drinks/gyeongju_beopju.png.asset.json";
import hansan from "@/assets/drinks/hansan.png.asset.json";
import samhae from "@/assets/drinks/samhae.png.asset.json";
import susam43 from "@/assets/drinks/susam43.png.asset.json";

/** Bottle photo URL per drink id; drinks without a photo fall back to the POTION placeholder. */
export const drinkImages: Record<string, string> = {
  andong: andong.url,
  apple_spirit: appleSpirit.url,
  baekryeon: baekryeon.url,
  berry: berry.url,
  bokdanji: bokdanji.url,
  boritak: boritak.url,
  donghae: donghae.url,
  geumsan: geumsan.url,
  goryangju_oak: goryangjuOak.url,
  goryangju_red: goryangjuRed.url,
  gyeongju_beopju: gyeongjuBeopju.url,
  hansan: hansan.url,
  samhae: samhae.url,
  susam43: susam43.url,
};
