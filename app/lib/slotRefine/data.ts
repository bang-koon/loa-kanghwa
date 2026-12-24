export type SlotCategory = "weapon" | "gauntlet" | "armor";

export interface StageCost {
  stone: number;
  fusion: number;
  booster: number; // 1회 투입 시 필요한 위대한 불씨/바늘 개수
  silver: number;
  gold: number;
}

export const MAX_STAGE = 25;

// 실패 1회당 장인의 기운 증가량 = 해당 시도의 성공률 / 2.15
export const JANGIN_DIVIDER = 2.15;

// 위대한 불씨/바늘 투입 시 성공률 배율. 게임 화면으로 확인하지 못한 값이다.
export const BOOSTER_MULTIPLIER = 2;

export const SLOTS: { name: string; category: SlotCategory }[] = [
  { name: "무기", category: "weapon" },
  { name: "완갑", category: "gauntlet" },
  { name: "투구", category: "armor" },
  { name: "견갑", category: "armor" },
  { name: "상의", category: "armor" },
  { name: "하의", category: "armor" },
  { name: "장갑", category: "armor" },
  { name: "허리띠", category: "armor" },
];

export const GOLD = "골드";
export const FUSION = "루멘테르 융화 재료";

export const STONE: Record<SlotCategory, string> = {
  weapon: "생명의 파괴석",
  gauntlet: "생명의 파괴석",
  armor: "생명의 수호석",
};

export const BOOSTER: Record<SlotCategory, string> = {
  weapon: "위대한 불씨",
  gauntlet: "위대한 불씨",
  armor: "위대한 바늘",
};

const ICON_CDN = "https://cdn-lostark.game.onstove.com/efui_iconatlas/use";

export const MATERIAL_ICONS: Record<string, string> = {
  [GOLD]: "/images/골드.png",
  "생명의 파괴석": `${ICON_CDN}/use_15_232.png`,
  "생명의 수호석": `${ICON_CDN}/use_15_233.png`,
  [FUSION]: `${ICON_CDN}/use_15_163.png`,
  "위대한 불씨": `${ICON_CDN}/use_15_78.png`,
  "위대한 바늘": `${ICON_CDN}/use_15_79.png`,
};

// 아래 확률과 비용의 키는 모두 목표 단계다. (24 = 23 → 24단계)
// 출처: https://loalogol.kr/refining (팬사이트, 2026-12-24 확인). 공식 발표 수치가 아니다.
// 방어구 24, 25단계만 게임 화면 값(https://loasplit.co.kr/refining)과 일치하는 것을 확인했다.
export const SUCCESS_RATE: Record<number, number> = {
  1: 0.3,
  2: 0.3,
  3: 0.3,
  4: 0.3,
  5: 0.3,
  6: 0.2,
  7: 0.2,
  8: 0.2,
  9: 0.2,
  10: 0.2,
  11: 0.2,
  12: 0.1,
  13: 0.1,
  14: 0.08,
  15: 0.08,
  16: 0.08,
  17: 0.06,
  18: 0.06,
  19: 0.06,
  20: 0.03,
  21: 0.03,
  22: 0.02,
  23: 0.02,
  24: 0.01,
  25: 0.01,
};

// 확인하지 못한 단계는 추정값을 넣지 않고 비워 둔다. 비어 있는 단계는 화면에서 선택할 수 없다.
export const STAGE_COST: Record<SlotCategory, Record<number, StageCost>> = {
  weapon: {
    1: { stone: 273, fusion: 10, booster: 20, silver: 43717, gold: 2888 },
    2: { stone: 288, fusion: 11, booster: 20, silver: 46018, gold: 3040 },
    3: { stone: 304, fusion: 12, booster: 20, silver: 48441, gold: 3201 },
    4: { stone: 320, fusion: 13, booster: 20, silver: 50991, gold: 3370 },
    5: { stone: 337, fusion: 14, booster: 20, silver: 53675, gold: 3548 },
    6: { stone: 355, fusion: 15, booster: 20, silver: 56500, gold: 3735 },
    7: { stone: 374, fusion: 16, booster: 20, silver: 59474, gold: 3932 },
    8: { stone: 394, fusion: 17, booster: 20, silver: 62605, gold: 4139 },
    9: { stone: 415, fusion: 18, booster: 20, silver: 65900, gold: 4357 },
    10: { stone: 437, fusion: 19, booster: 20, silver: 69369, gold: 4587 },
    11: { stone: 461, fusion: 20, booster: 25, silver: 73020, gold: 4829 },
    12: { stone: 486, fusion: 22, booster: 25, silver: 76864, gold: 5084 },
    13: { stone: 542, fusion: 26, booster: 25, silver: 76864, gold: 5649 },
    14: { stone: 574, fusion: 27, booster: 25, silver: 76864, gold: 6006 },
    16: { stone: 678, fusion: 32, booster: 25, silver: 76864, gold: 7099 },
    18: { stone: 766, fusion: 37, booster: 30, silver: 76864, gold: 8049 },
    20: { stone: 822, fusion: 40, booster: 30, silver: 76864, gold: 8653 },
  },
  gauntlet: {
    1: { stone: 502, fusion: 33, booster: 30, silver: 318224, gold: 7885 },
    2: { stone: 516, fusion: 34, booster: 30, silver: 318224, gold: 8189 },
    3: { stone: 532, fusion: 36, booster: 30, silver: 318224, gold: 8507 },
    4: { stone: 546, fusion: 37, booster: 30, silver: 318224, gold: 8841 },
    5: { stone: 562, fusion: 38, booster: 30, silver: 318224, gold: 8981 },
    6: { stone: 528, fusion: 38, booster: 40, silver: 318224, gold: 8981 },
    7: { stone: 548, fusion: 39, booster: 40, silver: 318224, gold: 9337 },
    8: { stone: 566, fusion: 40, booster: 40, silver: 318224, gold: 9604 },
    9: { stone: 584, fusion: 40, booster: 40, silver: 318224, gold: 9604 },
    10: { stone: 614, fusion: 40, booster: 40, silver: 318224, gold: 9604 },
  },
  armor: {
    1: { stone: 254, fusion: 2, booster: 20, silver: 26190, gold: 1747 },
    2: { stone: 268, fusion: 3, booster: 20, silver: 27569, gold: 1839 },
    3: { stone: 283, fusion: 4, booster: 20, silver: 29020, gold: 1936 },
    4: { stone: 298, fusion: 5, booster: 20, silver: 30548, gold: 2038 },
    5: { stone: 314, fusion: 6, booster: 20, silver: 32156, gold: 2146 },
    6: { stone: 331, fusion: 7, booster: 20, silver: 33849, gold: 2259 },
    7: { stone: 349, fusion: 8, booster: 20, silver: 35631, gold: 2378 },
    8: { stone: 368, fusion: 9, booster: 20, silver: 37507, gold: 2504 },
    9: { stone: 388, fusion: 10, booster: 20, silver: 39482, gold: 2636 },
    10: { stone: 409, fusion: 11, booster: 20, silver: 41560, gold: 2775 },
    11: { stone: 431, fusion: 12, booster: 25, silver: 43748, gold: 2922 },
    12: { stone: 454, fusion: 13, booster: 25, silver: 46051, gold: 3076 },
    13: { stone: 502, fusion: 15, booster: 25, silver: 46051, gold: 3389 },
    14: { stone: 520, fusion: 15, booster: 25, silver: 46051, gold: 3579 },
    15: { stone: 574, fusion: 18, booster: 25, silver: 46051, gold: 3943 },
    16: { stone: 616, fusion: 19, booster: 25, silver: 46051, gold: 4247 },
    17: { stone: 636, fusion: 19, booster: 30, silver: 46051, gold: 4433 },
    18: { stone: 684, fusion: 22, booster: 30, silver: 46051, gold: 4783 },
    19: { stone: 718, fusion: 23, booster: 30, silver: 46051, gold: 5170 },
    20: { stone: 746, fusion: 23, booster: 30, silver: 46051, gold: 5170 },
    21: { stone: 774, fusion: 25, booster: 30, silver: 46816, gold: 5551 },
    22: { stone: 794, fusion: 26, booster: 40, silver: 46816, gold: 5778 },
    23: { stone: 842, fusion: 27, booster: 40, silver: 46816, gold: 6096 },
    24: { stone: 854, fusion: 28, booster: 40, silver: 46816, gold: 6287 },
    25: { stone: 900, fusion: 30, booster: 40, silver: 46816, gold: 6597 },
  },
};
