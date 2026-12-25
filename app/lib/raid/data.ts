export type RaidMode = "파티" | "동료";

export interface Gate {
  gold: number; // 골드 보상 (귀속 골드 포함)
  boundGold: number; // 골드 보상 중 캐릭터 귀속 골드
  bonusGold: number; // 더보기 소모 골드
  materials: Record<string, number>;
}

export interface Raid {
  name: string;
  mode: RaidMode;
  difficulty: string;
  image: string;
  itemLevel: number;
  combatPower: number;
  gates: Gate[];
}

export const RAID_MODES: RaidMode[] = ["파티", "동료"];
export const RAID_LEVELS = [1700, 1715, 1740, 1765, 1790];

// 모드/난이도별 입장 조건과 골드의 출처 (공식)
export const RAID_GOLD_SOURCE =
  "https://cdn-lostark.game.onstove.com/uploadfiles/97f8fbe1de1f40a4ad8fd25d347c96f4.html";

// materials 수량의 출처: https://loalogol.kr (팬사이트, 2026-12-24 확인). 공식 발표 수치가 아니다.
// https://loacheck.com/raid-info 와 전 항목, 모코코 위키와 세르카 항목의 수량이 일치한다.
// "운명의 성장 주화"는 로아체크에서 "클리어 메달"로 표기하지만, 2부 보상 이름은 운명의 성장 주화로 확인했다. (2026-12-25)
export const RAIDS: Raid[] = [
  {
    name: "지평의 성당",
    mode: "동료",
    difficulty: "노말",
    image: "지평의성당.png",
    itemLevel: 1700,
    combatPower: 1000,
    gates: [
      { gold: 13500, boundGold: 13500, bonusGold: 4320, materials: { "생명의 파괴석": 15, "생명의 수호석": 45, "운명의 성장 주화": 1300 } },
      { gold: 16500, boundGold: 16500, bonusGold: 5280, materials: { "생명의 파괴석": 25, "생명의 수호석": 75, "운명의 성장 주화": 2100 } },
    ],
  },
  {
    name: "지평의 성당",
    mode: "동료",
    difficulty: "하드",
    image: "지평의성당.png",
    itemLevel: 1715,
    combatPower: 2350,
    gates: [
      { gold: 16000, boundGold: 16000, bonusGold: 5120, materials: { "생명의 파괴석": 20, "생명의 수호석": 60, "운명의 성장 주화": 1300 } },
      { gold: 24000, boundGold: 24000, bonusGold: 7680, materials: { "생명의 파괴석": 30, "생명의 수호석": 90, "운명의 성장 주화": 2100 } },
    ],
  },
  {
    name: "지평의 성당",
    mode: "동료",
    difficulty: "마스터",
    image: "지평의성당.png",
    itemLevel: 1740,
    combatPower: 3900,
    gates: [
      { gold: 20000, boundGold: 20000, bonusGold: 6400, materials: { "생명의 파괴석": 35, "생명의 수호석": 105, "운명의 성장 주화": 1300 } },
      { gold: 30000, boundGold: 30000, bonusGold: 9600, materials: { "생명의 파괴석": 50, "생명의 수호석": 150, "운명의 성장 주화": 2100 } },
    ],
  },
  {
    name: "지평의 성당",
    mode: "파티",
    difficulty: "하드",
    image: "지평의성당.png",
    itemLevel: 1715,
    combatPower: 2350,
    gates: [
      { gold: 16000, boundGold: 16000, bonusGold: 5120, materials: { "생명의 파괴석": 20, "생명의 수호석": 60, "운명의 성장 주화": 1300 } },
      { gold: 24000, boundGold: 24000, bonusGold: 7680, materials: { "생명의 파괴석": 30, "생명의 수호석": 90, "운명의 성장 주화": 2100 } },
    ],
  },
  {
    name: "지평의 성당",
    mode: "파티",
    difficulty: "마스터",
    image: "지평의성당.png",
    itemLevel: 1740,
    combatPower: 3900,
    gates: [
      { gold: 20000, boundGold: 20000, bonusGold: 6400, materials: { "생명의 파괴석": 35, "생명의 수호석": 105, "운명의 성장 주화": 1300 } },
      { gold: 30000, boundGold: 30000, bonusGold: 9600, materials: { "생명의 파괴석": 50, "생명의 수호석": 150, "운명의 성장 주화": 2100 } },
    ],
  },
  {
    name: "세르카",
    mode: "동료",
    difficulty: "노말",
    image: "세르카.png",
    itemLevel: 1700,
    combatPower: 1250,
    gates: [
      { gold: 13500, boundGold: 13500, bonusGold: 4320, materials: { "생명의 파괴석": 15, "생명의 수호석": 45, "운명의 성장 주화": 1300 } },
      { gold: 16500, boundGold: 16500, bonusGold: 5280, materials: { "생명의 파괴석": 25, "생명의 수호석": 75, "운명의 성장 주화": 2100 } },
    ],
  },
  {
    name: "세르카",
    mode: "동료",
    difficulty: "하드",
    image: "세르카.png",
    itemLevel: 1715,
    combatPower: 2650,
    gates: [
      { gold: 16500, boundGold: 16500, bonusGold: 5280, materials: { "생명의 파괴석": 20, "생명의 수호석": 60, "운명의 성장 주화": 1300 } },
      { gold: 25500, boundGold: 25500, bonusGold: 8160, materials: { "생명의 파괴석": 30, "생명의 수호석": 90, "운명의 성장 주화": 2100 } },
    ],
  },
  {
    name: "세르카",
    mode: "동료",
    difficulty: "마스터",
    image: "세르카.png",
    itemLevel: 1740,
    combatPower: 4400,
    gates: [
      { gold: 20000, boundGold: 20000, bonusGold: 6400, materials: { "생명의 파괴석": 35, "생명의 수호석": 105, "운명의 성장 주화": 1300 } },
      { gold: 30000, boundGold: 30000, bonusGold: 9600, materials: { "생명의 파괴석": 50, "생명의 수호석": 150, "운명의 성장 주화": 2100 } },
    ],
  },
  {
    name: "세르카",
    mode: "파티",
    difficulty: "하드",
    image: "세르카.png",
    itemLevel: 1715,
    combatPower: 2650,
    gates: [
      { gold: 16500, boundGold: 12375, bonusGold: 5280, materials: { "생명의 파괴석": 20, "생명의 수호석": 60, "운명의 성장 주화": 1300 } },
      { gold: 25500, boundGold: 19125, bonusGold: 8160, materials: { "생명의 파괴석": 30, "생명의 수호석": 90, "운명의 성장 주화": 2100 } },
    ],
  },
  {
    name: "세르카",
    mode: "파티",
    difficulty: "마스터",
    image: "세르카.png",
    itemLevel: 1740,
    combatPower: 4400,
    gates: [
      { gold: 20000, boundGold: 10000, bonusGold: 6400, materials: { "생명의 파괴석": 35, "생명의 수호석": 105, "운명의 성장 주화": 1300 } },
      { gold: 30000, boundGold: 15000, bonusGold: 9600, materials: { "생명의 파괴석": 50, "생명의 수호석": 150, "운명의 성장 주화": 2100 } },
    ],
  },
  {
    name: "세르카",
    mode: "파티",
    difficulty: "나이트메어",
    image: "세르카.png",
    itemLevel: 1765,
    combatPower: 6900,
    gates: [
      { gold: 25600, boundGold: 6400, bonusGold: 8190, materials: { "생명의 파괴석": 40, "생명의 수호석": 120, "운명의 성장 주화": 1300 } },
      { gold: 38400, boundGold: 9600, bonusGold: 12290, materials: { "생명의 파괴석": 60, "생명의 수호석": 180, "운명의 성장 주화": 2100, "고대 보구 조율석": 2, "고대 장신구 조율석": 6 } },
    ],
  },
  {
    name: "벨가르딘",
    mode: "동료",
    difficulty: "노말",
    image: "벨가르딘.png",
    itemLevel: 1715,
    combatPower: 2000,
    gates: [
      { gold: 16000, boundGold: 16000, bonusGold: 5120, materials: { "생명의 파괴석": 20, "생명의 수호석": 60, "운명의 성장 주화": 1700 } },
      { gold: 24000, boundGold: 24000, bonusGold: 7680, materials: { "생명의 파괴석": 30, "생명의 수호석": 90, "운명의 성장 주화": 2700 } },
    ],
  },
  {
    name: "벨가르딘",
    mode: "동료",
    difficulty: "하드",
    image: "벨가르딘.png",
    itemLevel: 1740,
    combatPower: 3400,
    gates: [
      { gold: 20000, boundGold: 20000, bonusGold: 6400, materials: { "생명의 파괴석": 35, "생명의 수호석": 105, "운명의 성장 주화": 1700 } },
      { gold: 30000, boundGold: 30000, bonusGold: 9600, materials: { "생명의 파괴석": 50, "생명의 수호석": 150, "운명의 성장 주화": 2700 } },
    ],
  },
  {
    name: "벨가르딘",
    mode: "동료",
    difficulty: "마스터",
    image: "벨가르딘.png",
    itemLevel: 1765,
    combatPower: 5700,
    gates: [
      { gold: 24800, boundGold: 24800, bonusGold: 7940, materials: { "생명의 파괴석": 40, "생명의 수호석": 120, "운명의 성장 주화": 1700 } },
      { gold: 37200, boundGold: 37200, bonusGold: 11900, materials: { "생명의 파괴석": 60, "생명의 수호석": 180, "운명의 성장 주화": 2700, "고대 무기 조율석": 1, "고대 방어구 조율석": 3 } },
    ],
  },
  {
    name: "벨가르딘",
    mode: "파티",
    difficulty: "하드",
    image: "벨가르딘.png",
    itemLevel: 1740,
    combatPower: 3400,
    gates: [
      { gold: 20000, boundGold: 10000, bonusGold: 6400, materials: { "생명의 파괴석": 35, "생명의 수호석": 105, "운명의 성장 주화": 1700 } },
      { gold: 30000, boundGold: 15000, bonusGold: 9600, materials: { "생명의 파괴석": 50, "생명의 수호석": 150, "운명의 성장 주화": 2700 } },
    ],
  },
  {
    name: "벨가르딘",
    mode: "파티",
    difficulty: "마스터",
    image: "벨가르딘.png",
    itemLevel: 1765,
    combatPower: 5700,
    gates: [
      { gold: 24800, boundGold: 6200, bonusGold: 7940, materials: { "생명의 파괴석": 40, "생명의 수호석": 120, "운명의 성장 주화": 1700 } },
      { gold: 37200, boundGold: 9300, bonusGold: 11900, materials: { "생명의 파괴석": 60, "생명의 수호석": 180, "운명의 성장 주화": 2700, "고대 무기 조율석": 1, "고대 방어구 조율석": 3 } },
    ],
  },
  {
    name: "벨가르딘",
    mode: "파티",
    difficulty: "나이트메어",
    image: "벨가르딘.png",
    itemLevel: 1790,
    combatPower: 8800,
    gates: [
      { gold: 30000, boundGold: 0, bonusGold: 9600, materials: { "생명의 파괴석": 45, "생명의 수호석": 135, "운명의 성장 주화": 1700 } },
      { gold: 45000, boundGold: 0, bonusGold: 14400, materials: { "생명의 파괴석": 70, "생명의 수호석": 210, "운명의 성장 주화": 2700, "고대 무기 조율석": 2, "고대 방어구 조율석": 6 } },
    ],
  },
];
