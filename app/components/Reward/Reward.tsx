"use client";
import { useState } from "react";
import Image from "next/image";
import styles from "./Reward.module.scss";
import RaidTimeline from "./RaidTimeline";
// import RewardDetail from "./RewardDetail";
import { RAID_GOLD_SOURCE, RAID_MODES, RaidMode } from "@/app/lib/raid/data";

// "자세히" 화면은 재료 정보가 다 확인될 때까지 숨긴다.
// 되살리려면 이 파일에서 주석 처리한 부분(import, viewMode, 버튼, RewardDetail, 수량 안내)을 모두 풀고,
// <RaidTimeline>을 viewMode === "timeline"일 때만 보여주면 된다.
const Reward = () => {
  // const [viewMode, setViewMode] = useState<"timeline" | "classic">("timeline");
  const [mode, setMode] = useState<RaidMode>("파티");

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: "100%" }}>
      <div className={styles.container}>
        <div className={styles.tabContainer}>
          {/* <button
            className={styles.tab}
            style={{ backgroundColor: "#ffffff", borderColor: "#dee2e6", color: "#495057", marginRight: "20px" }}
            onClick={() => setViewMode(viewMode === "timeline" ? "classic" : "timeline")}
          >
            {viewMode === "timeline" ? "자세히" : "간략히"}
          </button> */}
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

        {/* {viewMode === "classic" && <RewardDetail mode={mode} />} */}
      </div>

      <RaidTimeline mode={mode} />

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
            {/* {viewMode === "classic" && <span>• 보상 재료 수량은 실제 게임과 다를 수 있습니다.</span>} */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reward;
