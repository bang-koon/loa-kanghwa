"use client";
import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Mousewheel, FreeMode } from "swiper/modules";
import Image from "next/image";
import "swiper/css";
import styles from "./Reward.module.scss";
import { MATERIAL_ICONS } from "@/app/lib/slotRefine/data";
import { Gate, RAIDS, RaidMode } from "@/app/lib/raid/data";

// 관문별 재료까지 보여주는 "자세히" 화면. 재료 정보가 다 확인될 때까지 Reward.tsx에서 주석 처리해 두었다.
const getRaids = (mode: RaidMode) => RAIDS.filter((raid) => raid.mode === mode);

const sumGates = (gates: Gate[]): Gate =>
  gates.reduce(
    (total, gate) => {
      const materials = { ...total.materials };
      for (const [name, count] of Object.entries(gate.materials)) {
        materials[name] = (materials[name] ?? 0) + count;
      }
      return {
        gold: total.gold + gate.gold,
        boundGold: total.boundGold + gate.boundGold,
        bonusGold: total.bonusGold + gate.bonusGold,
        materials,
      };
    },
    { gold: 0, boundGold: 0, bonusGold: 0, materials: {} },
  );

const GoldAmount = ({ amount }: { amount: number }) => (
  <div className={styles.goldContentWrapper}>
    <span className={styles.goldText}>{amount.toLocaleString()}</span>
    <Image className={styles.goldIcon} src="/reward/gold.png" alt="골드" width={20} height={20} />
  </div>
);

const GateRow = ({ label, gate }: { label: string; gate: Gate }) => (
  <div className={styles.row}>
    <div className={styles.gateCol}>{label}</div>
    <div className={styles.materialCol}>
      <div className={styles.materialsWrapper}>
        {Object.entries(gate.materials).map(([name, count]) => (
          <div key={name} className={styles.materialItem}>
            {MATERIAL_ICONS[name] ? (
              <div
                className={styles.materialIcon}
                role="img"
                aria-label={name}
                title={name}
                style={{ backgroundImage: `url(${MATERIAL_ICONS[name]})` }}
              ></div>
            ) : (
              <span className={styles.materialText}>{name}</span>
            )}
            <span>x {count.toLocaleString()}</span>
          </div>
        ))}
      </div>
    </div>
    <div className={styles.goldCol}>
      <GoldAmount amount={gate.bonusGold} />
    </div>
    <div className={`${styles.goldCol} ${styles.goldWithBound}`}>
      <GoldAmount amount={gate.gold} />
      <span className={styles.boundText}>
        {gate.boundGold === 0
          ? "귀속 없음"
          : gate.boundGold === gate.gold
            ? "전부 귀속"
            : `귀속 ${gate.boundGold.toLocaleString()}`}
      </span>
    </div>
  </div>
);

interface Props {
  mode: RaidMode;
}

const RewardDetail = ({ mode }: Props) => {
  const [selectedRaidName, setSelectedRaidName] = useState<string>(RAIDS[0].name);
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>("하드");

  const raids = getRaids(mode);
  const raidNames = Array.from(new Set(raids.map((raid) => raid.name)));
  const difficulties = raids.filter((raid) => raid.name === selectedRaidName);
  // 모드나 레이드를 바꿔 같은 난이도가 없으면 가장 낮은 난이도를 보여준다.
  const raid = difficulties.find((r) => r.difficulty === selectedDifficulty) ?? difficulties[0];

  return (
    <>
      <Swiper
        modules={[Mousewheel, FreeMode]}
        spaceBetween={8}
        slidesPerView={"auto"}
        freeMode={true}
        mousewheel={{ sensitivity: 1.5 }}
        className={styles.raidSelector}
      >
        {raidNames.map((name) => (
          <SwiperSlide
            key={name}
            className={`${styles.raidSlide} ${selectedRaidName === name ? styles.selected : ""}`}
            onClick={() => setSelectedRaidName(name)}
          >
            <div
              className={styles.raidImagePlaceholder}
              style={{ backgroundImage: `url(/raid/${RAIDS.find((r) => r.name === name)?.image})` }}
            ></div>
            <span className={styles.raidNameInSlide}>{name}</span>
          </SwiperSlide>
        ))}
      </Swiper>

      <div className={styles.raidContentBox}>
        <div className={styles.raidHeader}>
          <div className={styles.raidHeaderLeft}>
            <div className={styles.raidImage} style={{ backgroundImage: `url(/raid/${raid.image})` }}></div>
            <div className={styles.raidInfo}>
              <span className={styles.raidName}>{raid.name}</span>
              <span className={styles.itemLevel}>아이템 레벨 {raid.itemLevel}</span>
              <span className={styles.itemLevel}>최소 전투력 {raid.combatPower.toLocaleString()}</span>
            </div>
          </div>
          <div className={styles.difficultyButtons}>
            {difficulties.map(({ difficulty }) => (
              <button
                key={difficulty}
                aria-pressed={raid.difficulty === difficulty}
                className={`${styles.difficultyButton} ${raid.difficulty === difficulty ? styles.active : ""}`}
                onClick={() => setSelectedDifficulty(difficulty)}
              >
                {difficulty}
              </button>
            ))}
          </div>
        </div>
        <div className={styles.tableContainer}>
          <div className={styles.raidTable}>
            <div className={`${styles.row} ${styles.headerRow}`}>
              <div className={`${styles.headerCol} ${styles.gateCol}`}>관문</div>
              <div className={`${styles.headerCol} ${styles.materialCol}`}>보상</div>
              <div className={`${styles.headerCol} ${styles.goldCol}`}>더보기 골드</div>
              <div className={`${styles.headerCol} ${styles.goldCol}`}>골드</div>
            </div>
            {raid.gates.map((gate, index) => (
              <GateRow key={index} label={`${index + 1}`} gate={gate} />
            ))}
            <GateRow label="합계" gate={sumGates(raid.gates)} />
          </div>
        </div>
      </div>
    </>
  );
};

export default RewardDetail;
