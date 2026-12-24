"use client";
import React, { useEffect, useState } from "react";
import styles from "./RaidTimeline.module.scss";
import { RAID_LEVELS, RAIDS, RaidMode } from "@/app/lib/raid/data";

const raidNames = Array.from(new Set(RAIDS.map((raid) => raid.name)));

// 좁은 화면에서 설명이 화면 밖으로 나가지 않도록 열 위치에 따라 정렬을 바꾼다.
const TOOLTIP_ALIGNS = [styles.alignLeft, styles.alignLeft, "", styles.alignRight, styles.alignRight];

interface Props {
  mode: RaidMode;
}

export default function RaidTimeline({ mode }: Props) {
  // 터치 기기에서 탭으로 연 카드. 마우스를 쓰는 기기는 hover로 보여준다.
  const [openCard, setOpenCard] = useState<string | null>(null);

  useEffect(() => setOpenCard(null), [mode]);

  useEffect(() => {
    if (!openCard) return;
    // 스크롤할 때는 pointerup 대신 pointercancel이 발생하므로 설명이 닫히지 않는다.
    const closeOnOutsideTap = (event: PointerEvent) => {
      if (!(event.target as Element).closest(`.${styles.raidCard}`)) setOpenCard(null);
    };
    document.addEventListener("pointerup", closeOnOutsideTap);
    return () => document.removeEventListener("pointerup", closeOnOutsideTap);
  }, [openCard]);

  return (
    <div className={styles.timelineWrapper}>
      <div className={styles.timelineContainer}>
        {/* Header (Levels) */}
        <div className={styles.headerRow}>
          <div className={styles.rowLabel} />
          {RAID_LEVELS.map((level) => (
            <div key={level} className={styles.levelHeader}>
              {level}
            </div>
          ))}
        </div>

        {/* Raid Rows */}
        {raidNames.map((name) => (
          <div key={name} className={`${styles.raidRow} ${openCard?.startsWith(`${name}-`) ? styles.openRow : ""}`}>
            <div className={styles.rowLabel}>{name}</div>
            <div className={styles.cellsWrapper}>
              {/* Background track line */}
              <div className={styles.trackLine} />

              {RAID_LEVELS.map((level, levelIndex) => {
                const raid = RAIDS.find((r) => r.name === name && r.mode === mode && r.itemLevel === level);
                if (!raid) return <div key={level} className={styles.cell} />;

                const cardKey = `${name}-${level}`;
                const isOpen = openCard === cardKey;
                const gold = raid.gates.reduce((sum, gate) => sum + gate.gold, 0);
                const boundGold = raid.gates.reduce((sum, gate) => sum + gate.boundGold, 0);

                return (
                  <div key={level} className={`${styles.cell} ${isOpen ? styles.openCell : ""}`}>
                    <div
                      className={`${styles.raidCard} ${isOpen ? styles.open : ""}`}
                      onClick={() => setOpenCard(isOpen ? null : cardKey)}
                    >
                      <div className={styles.imageBox} style={{ backgroundImage: `url(/raid/${raid.image})` }} />
                      <div className={styles.cardInfo}>
                        <span className={styles.difficulty}>{raid.difficulty}</span>
                        <span className={styles.gold}>{gold.toLocaleString()} G</span>
                        <span className={styles.bound}>
                          {boundGold === 0
                            ? "귀속 없음"
                            : boundGold === gold
                              ? "전부 귀속"
                              : `귀속 ${boundGold.toLocaleString()}`}
                        </span>
                      </div>

                      <div className={`${styles.tooltip} ${TOOLTIP_ALIGNS[levelIndex]}`}>
                        <div>최소 전투력 {raid.combatPower.toLocaleString()}</div>
                        {raid.gates.map((gate, index) => (
                          <div key={index} className={styles.tooltipRow}>
                            <div className={styles.tooltipGate}>{index + 1}관문</div>
                            <div className={styles.tooltipDetail}>
                              <span>
                                기본 <span className={styles.tooltipHighlight}>{gate.gold.toLocaleString()}G</span>
                              </span>
                              <span>/</span>
                              <span>
                                더보기{" "}
                                <span className={styles.tooltipHighlight}>{gate.bonusGold.toLocaleString()}G</span>
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
      <p className={styles.credit}>
        * UI 출처:{" "}
        <a
          href="https://www.inven.co.kr/board/lostark/4821/110268"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.creditLink}
        >
          인벤 &apos;미도레&apos;님
        </a>
      </p>
    </div>
  );
}
