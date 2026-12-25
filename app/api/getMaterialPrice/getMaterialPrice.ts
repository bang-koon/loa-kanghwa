import { unstable_cache } from "next/cache";
import { BOOSTER, FUSION, GOLD, STONE } from "@/app/lib/slotRefine/data";
import { MaterialPrices } from "@/app/lib/types";

interface MarketItem {
  Name: string;
  CurrentMinPrice: number;
  RecentPrice: number;
  BundleCount: number;
}

const REQUIRED_MATERIALS = Array.from(new Set([...Object.values(STONE), FUSION, ...Object.values(BOOSTER)]));

const fetchMaterialPrice = async (): Promise<MaterialPrices> => {
  const url = process.env.MARKET_URL;
  if (!url) {
    throw new Error("MARKET_URL is not defined");
  }

  const response = await fetch(url, { headers: { Accept: "application/json" }, next: { revalidate: 1800 } });
  if (!response.ok) {
    throw new Error(`Failed to fetch material price: ${response.status} ${response.statusText}`);
  }

  const data: { updateTime: string; items: MarketItem[] } = await response.json();
  const prices: Record<string, number> = { [GOLD]: 1 };

  for (const name of REQUIRED_MATERIALS) {
    const item = data.items.find(({ Name }) => Name === name);
    const price = item && (item.CurrentMinPrice || item.RecentPrice) / (item.BundleCount || 1);
    // 가격이 빠진 채로 계산하면 비용이 실제보다 싸게 나오므로 실패로 처리한다.
    if (!price) {
      throw new Error(`Missing market price: ${name}`);
    }
    prices[name] = price;
  }

  return { prices, updatedAt: data.updateTime };
};

export const getMaterialPrice = unstable_cache(fetchMaterialPrice, ["slot-refine-material-prices"], {
  revalidate: 1800,
});
