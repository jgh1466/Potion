import baekryeon from "@/assets/drinks/baekryeon.png.asset.json";
import berry from "@/assets/drinks/berry.png.asset.json";
import bokdanji from "@/assets/drinks/bokdanji.png.asset.json";
import boritak from "@/assets/drinks/boritak.png.asset.json";
import donghae from "@/assets/drinks/donghae.png.asset.json";
import geumsan from "@/assets/drinks/geumsan.png.asset.json";
import gyeongjuBeopju from "@/assets/drinks/gyeongju_beopju.png.asset.json";

/** Bottle photo URL per drink id; drinks without a photo fall back to the POTION placeholder. */
export const drinkImages: Record<string, string> = {
  baekryeon: baekryeon.url,
  berry: berry.url,
  bokdanji: bokdanji.url,
  boritak: boritak.url,
  donghae: donghae.url,
  geumsan: geumsan.url,
  gyeongju_beopju: gyeongjuBeopju.url,
};
