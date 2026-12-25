import {
  BOOSTER,
  BOOSTER_MULTIPLIER,
  FUSION,
  GOLD,
  JANGIN_DIVIDER,
  SLOTS,
  STAGE_COST,
  STONE,
  SUCCESS_RATE,
  SlotCategory,
} from "./data";

export type Strategy = "optimal" | "none" | "always";

export interface RefineResult {
  cost: number;
  silver: number;
  materials: Record<string, number>;
}

// 한 단계를 성공할 때까지의 평균 시도 횟수와, 그중 불씨/바늘을 넣는 평균 횟수
interface Attempts {
  cost: number;
  tries: number;
  boosted: number;
}

/**
 * 장인의 기운을 상태로 두고 성공까지의 평균 비용을 구한다.
 * 실패해도 성공률은 오르지 않으므로 상태는 장인의 기운 하나뿐이다.
 */
export function calculateAttempts(rate: number, baseCost: number, boosterCost: number, strategy: Strategy): Attempts {
  const memo = new Map<number, Attempts>();

  const attempt = (jangin: number, boosted: boolean): Attempts => {
    const prob = Math.min(boosted ? rate * BOOSTER_MULTIPLIER : rate, 1);
    const next = prob < 1 ? solve(jangin + prob / JANGIN_DIVIDER) : { cost: 0, tries: 0, boosted: 0 };
    const fail = 1 - prob;
    return {
      cost: baseCost + (boosted ? boosterCost : 0) + fail * next.cost,
      tries: 1 + fail * next.tries,
      boosted: (boosted ? 1 : 0) + fail * next.boosted,
    };
  };

  const solve = (jangin: number): Attempts => {
    // 장인의 기운이 가득 차면 다음 시도는 100% 성공하므로 불씨/바늘을 넣지 않는다.
    if (jangin >= 1 - 1e-9) return { cost: baseCost, tries: 1, boosted: 0 };

    const key = Math.round(jangin * 1e6);
    const cached = memo.get(key);
    if (cached) return cached;

    let result: Attempts;
    if (strategy === "optimal") {
      const without = attempt(jangin, false);
      const withBooster = attempt(jangin, true);
      result = withBooster.cost < without.cost ? withBooster : without;
    } else {
      result = attempt(jangin, strategy === "always");
    }

    memo.set(key, result);
    return result;
  };

  return solve(0);
}

function calculateStage(
  category: SlotCategory,
  stage: number,
  prices: Record<string, number>,
  strategy: Strategy,
): RefineResult {
  const { stone, fusion, booster, silver, gold } = STAGE_COST[category][stage];
  const baseCost = gold + stone * prices[STONE[category]] + fusion * prices[FUSION];
  const { cost, tries, boosted } = calculateAttempts(
    SUCCESS_RATE[category][stage],
    baseCost,
    booster * prices[BOOSTER[category]],
    strategy,
  );

  return {
    cost,
    silver: silver * tries,
    materials: {
      [STONE[category]]: stone * tries,
      [FUSION]: fusion * tries,
      [BOOSTER[category]]: booster * boosted,
      [GOLD]: gold * tries,
    },
  };
}

export function calculateSlotRefine(
  selection: Record<string, Set<number>>,
  prices: Record<string, number>,
  strategy: Strategy,
): RefineResult {
  const total: RefineResult = { cost: 0, silver: 0, materials: {} };
  const cache: Record<string, RefineResult> = {};

  for (const { name, category } of SLOTS) {
    for (const stage of Array.from(selection[name] ?? [])) {
      const key = `${category}-${stage}`;
      const result = (cache[key] ??= calculateStage(category, stage, prices, strategy));

      total.cost += result.cost;
      total.silver += result.silver;
      for (const [material, amount] of Object.entries(result.materials)) {
        total.materials[material] = (total.materials[material] ?? 0) + amount;
      }
    }
  }

  return total;
}
