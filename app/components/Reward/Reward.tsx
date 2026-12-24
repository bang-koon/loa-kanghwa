"use client";
import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Mousewheel, FreeMode } from "swiper/modules";
import Image from "next/image";
import "swiper/css";
import styles from "./Reward.module.scss";
import RaidTimeline from "./RaidTimeline";
import { MATERIAL_ICONS } from "@/app/lib/slotRefine/data";
import { Gate, RAID_GOLD_SOURCE, RAID_MODES, RAIDS, RaidMode } from "@/app/lib/raid/data";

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

const Reward = () => {
  const [viewMode, setViewMode] = useState<"timeline" | "classic">("timeline");
  const [mode, setMode] = useState<RaidMode>("파티");
  const [selectedRaidName, setSelectedRaidName] = useState<string>(RAIDS[0].name);
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>("하드");

  const raids = getRaids(mode);
  const raidNames = Array.from(new Set(raids.map((raid) => raid.name)));
  const difficulties = raids.filter((raid) => raid.name === selectedRaidName);
  // 모드나 레이드를 바꿔 같은 난이도가 없으면 가장 낮은 난이도를 보여준다.
  const raid = difficulties.find((r) => r.difficulty === selectedDifficulty) ?? difficulties[0];

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: "100%" }}>
      <div className={styles.container}>
        <div className={styles.tabContainer}>
          <button
            className={styles.tab}
            style={{ backgroundColor: "#ffffff", borderColor: "#dee2e6", color: "#495057", marginRight: "20px" }}
            onClick={() => setViewMode(viewMode === "timeline" ? "classic" : "timeline")}
          >
            {viewMode === "timeline" ? "자세히" : "간략히"}
          </button>
          {RAID_MODES.map((item) => (
            <button
              key={item}
              aria-pressed={mode === item}
              className={`${styles.tab} ${mode === item ? styles.active : ""}`}
              onClick={() => setMode(item)}
            >
              {item}
            </button>
          ))}
        </div>

        {viewMode === "classic" && (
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
                    <div className={`${styles.headerCol} ${styles.materialCol}`}>보상 (미확인)</div>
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
        )}
      </div>

      {viewMode === "timeline" && <RaidTimeline mode={mode} />}

      <div className={styles.container}>
        <div className={styles.notice}>
          <div className={styles.noticeHeader}>
            <Image src="/reward/infoCircle.svg" alt="" width={14} height={14} />
            <span className={styles.noticeTitle}>Notice</span>
          </div>
          <div className={styles.noticeContent}>
            <span>
              • 입장 조건과 골드는{" "}
              <a href={RAID_GOLD_SOURCE} target="_blank" rel="noreferrer">
                로스트아크 공식 안내
              </a>{" "}
              기준입니다. (2026.12.24 확인)
            </span>
            <span>• 골드 보상은 캐릭터당 주 2회까지 받을 수 있습니다.</span>
            {viewMode === "classic" && (
              <span>
                • 보상 재료 수량은 공식 발표가 없어 팬사이트{" "}
                <a href="https://loalogol.kr" target="_blank" rel="noreferrer">
                  로아로골
                </a>
                과{" "}
                <a href="https://loacheck.com/raid-info" target="_blank" rel="noreferrer">
                  로아체크
                </a>
                에서 일치한 값을 사용합니다. 실제 게임과 다를 수 있습니다.
              </span>
            )}
            {viewMode === "classic" && (
              <span>• 운명의 성장 주화는 사이트마다 이름이 달라(로아체크는 클리어 메달) 이름을 확인하고 있습니다.</span>
            )}
            <span>• 장비와 장신구 획득 수량은 확인되지 않아 표시하지 않습니다.</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reward;
