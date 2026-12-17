import { describe, expect, it } from "vitest";

import { drinksData } from "@/lib/menu-data";
import { drinkImages } from "@/lib/drink-images";

describe("POTION makgeolli", () => {
  const drink = drinksData.takju.find((item) => item.id === "potion_makgeolli");

  it("is a 6% takju made by POTION", () => {
    expect(drink).toMatchObject({ typeKo: "탁주", abv: "6%", makerKo: "포션" });
  });

  it("costs 10,000 won per bottle", () => {
    expect(drink?.bottle).toBe("10,000원");
  });

  it("has apple, yogurt and thick-texture characteristics", () => {
    expect(drink?.tagsKo).toEqual(["#사과", "#요거트", "#꾸덕"]);
  });

  it("starts with zero recommendations", () => {
    expect(drink?.likes).toBe(0);
  });

  it("has no bottle photo", () => {
    expect(drink).toBeDefined();
    expect(drinkImages["potion_makgeolli"]).toBeUndefined();
  });
});