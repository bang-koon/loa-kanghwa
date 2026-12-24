"use client";

import React, { useState } from "react";
import Image from "next/image";
import styles from "./RefineSelector.module.scss";
import { MAX_STAGE, SLOTS, STAGE_COST } from "@/app/lib/slotRefine/data";

interface Cell {
  slotIndex: number;
  stage: number;
}

interface RefineSelectorProps {
  selection: Record<string, Set<number>>;
  setSelection: React.Dispatch<React.SetStateAction<Record<string, Set<number>>>>;
}

const STAGES = Array.from({ length: MAX_STAGE }, (_, i) => i + 1);

const isAvailable = ({ slotIndex, stage }: Cell) => stage in STAGE_COST[SLOTS[slotIndex].category];

const getCellsInRange = (start: Cell, end: Cell): Cell[] => {
  const cells: Cell[] = [];
  for (let slotIndex = 0; slotIndex < SLOTS.length; slotIndex++) {
    if (slotIndex < Math.min(start.slotIndex, end.slotIndex) || slotIndex > Math.max(start.slotIndex, end.slotIndex)) {
      continue;
    }
    for (let stage = Math.min(start.stage, end.stage); stage <= Math.max(start.stage, end.stage); stage++) {
      const cell = { slotIndex, stage };
      if (isAvailable(cell)) cells.push(cell);
    }
  }
  return cells;
};

const RefineSelector = ({ selection, setSelection }: RefineSelectorProps) => {
  const [drag, setDrag] = useState<{ mode: "add" | "subtract"; start: Cell; end: Cell } | null>(null);

  const isSelected = ({ slotIndex, stage }: Cell) => selection[SLOTS[slotIndex].name]?.has(stage) ?? false;

  const handleMouseDown = (cell: Cell) => {
    setDrag({ mode: isSelected(cell) ? "subtract" : "add", start: cell, end: cell });
  };

  const handleMouseMove = (cell: Cell) => {
    if (drag && (drag.end.slotIndex !== cell.slotIndex || drag.end.stage !== cell.stage)) {
      setDrag({ ...drag, end: cell });
    }
  };

  const handleMouseUp = () => {
    if (!drag) return;

    setSelection(prev => {
      const next = { ...prev };
      for (const { slotIndex, stage } of getCellsInRange(drag.start, drag.end)) {
        const { name } = SLOTS[slotIndex];
        if (next[name] === prev[name]) next[name] = new Set(prev[name]);
        if (drag.mode === "add") next[name].add(stage);
        else next[name].delete(stage);
      }
      return next;
    });
    setDrag(null);
  };

  const draggedCells = new Set(
    drag ? getCellsInRange(drag.start, drag.end).map(cell => `${cell.slotIndex}-${cell.stage}`) : [],
  );

  const getCellClassName = (cell: Cell) => {
    if (!isAvailable(cell)) return `${styles.gradeCell} ${styles.unavailable}`;

    let className = styles.gradeCell;
    if (isSelected(cell)) className += ` ${styles.selected}`;
    if (drag && draggedCells.has(`${cell.slotIndex}-${cell.stage}`)) {
      className += ` ${drag.mode === "add" ? styles.draggingAdd : styles.draggingSubtract}`;
    }
    return className;
  };

  return (
    <div className={styles.selectorContainer} onMouseUp={handleMouseUp} onMouseLeave={handleMouseUp}>
      <div className={styles.toolbar}>
        <span>올릴 단계를 클릭하거나 드래그하세요.</span>
        <button type="button" onClick={() => setSelection({})}>
          초기화
        </button>
      </div>
      <div className={styles.gridContainer}>
        <div className={styles.grid} style={{ gridTemplateColumns: `60px repeat(${MAX_STAGE}, 40px)` }}>
          <div className={styles.partCell}></div>
          {STAGES.map(stage => (
            <div key={stage} className={styles.gradeCellHeader}>
              +{stage}
            </div>
          ))}
          {SLOTS.map(({ name }, slotIndex) => (
            <React.Fragment key={name}>
              <div className={styles.partCell}>{name}</div>
              {STAGES.map(stage => {
                const cell = { slotIndex, stage };
                return (
                  <div
                    key={stage}
                    className={getCellClassName(cell)}
                    title={isAvailable(cell) ? `${name} ${stage - 1} → ${stage}단계` : "수치 미확인"}
                    onMouseDown={() => handleMouseDown(cell)}
                    onMouseMove={() => handleMouseMove(cell)}
                  ></div>
                );
              })}
            </React.Fragment>
          ))}
        </div>
      </div>
      <div className={styles.notice}>
        <div className={styles.noticeHeader}>
          <Image src="/reward/infoCircle.svg" alt="" width={14} height={14} />
          <span className={styles.noticeTitle}>미확인 수치 안내</span>
        </div>
        <div className={styles.noticeContent}>
          <span>
            {" "}
            • 단계별 확률과 비용은 공식 발표가 없어 팬사이트{" "}
            <a href="https://loalogol.kr/refining" target="_blank" rel="noreferrer">
              로아로골
            </a>
            의 값을 사용합니다. (2026.12.24 확인) 실제 게임과 다를 수 있습니다.
          </span>
          <span> • 위대한 불씨와 위대한 바늘은 성공률이 2배가 된다고 가정했습니다. (미확인)</span>
          <span> • 완갑의 성공률은 무기와 같다고 가정했습니다. (미확인)</span>
          <span> • 빗금 칸은 수치를 확인하지 못한 단계라 선택할 수 없습니다.</span>
        </div>
      </div>
    </div>
  );
};

export default RefineSelector;
