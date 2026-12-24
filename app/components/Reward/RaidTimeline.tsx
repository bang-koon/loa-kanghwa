"use client";
import React from "react";
import styles from "./RaidTimeline.module.scss";
import { RAID_LEVELS, RAIDS, RaidMode } from "@/app/lib/raid/data";

const raidNames = Array.from(new Set(RAIDS.map((raid) => raid.name)));

interface Props {
  mode: RaidMode;
}

export default function RaidTimeline({ mode }: Props) {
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
          <div key={name} className={styles.raidRow}>
            <div className={styles.rowLabel}>{name}</div>
            <div className={styles.cellsWrapper}>
              {/* Background track line */}
              <div className={styles.trackLine} />

              {RAID_LEVELS.map((level) => {
                const raid = RAIDS.find((r) => r.name === name && r.mode === mode && r.itemLevel === level);
                if (!raid) return <div key={level} className={styles.cell} />;

                const gold = raid.gates.reduce((sum, gate) => sum + gate.gold, 0);
                const boundGold = raid.gates.reduce((sum, gate) => sum + gate.boundGold, 0);

                return (
                  <div key={level} className={styles.cell}>
                    <div className={styles.raidCard}>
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

                      <div className={styles.tooltip}>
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
