"use client";

import React, { useState } from "react";
import Image from "next/image";
import styles from "./RefineSelector.module.scss";
import { MAX_STAGE, SLOTS } from "@/app/lib/slotRefine/data";

interface Cell {
  slotIndex: number;
  stage: number;
}

interface RefineSelectorProps {
  selection: Record<string, Set<number>>;
  setSelection: React.Dispatch<React.SetStateAction<Record<string, Set<number>>>>;
}

const STAGES = Array.from({ length: MAX_STAGE }, (_, i) => i + 1);

const getCellsInRange = (start: Cell, end: Cell): Cell[] => {
  const cells: Cell[] = [];
  for (let slotIndex = 0; slotIndex < SLOTS.length; slotIndex++) {
    if (slotIndex < Math.min(start.slotIndex, end.slotIndex) || slotIndex > Math.max(start.slotIndex, end.slotIndex)) {
      continue;
    }
    for (let stage = Math.min(start.stage, end.stage); stage <= Math.max(start.stage, end.stage); stage++) {
      cells.push({ slotIndex, stage });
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
                    title={`${name} ${stage - 1} → ${stage}단계`}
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
          <span className={styles.noticeTitle}>Notice</span>
        </div>
        <div className={styles.noticeContent}>
          <span>• 일부 수치는 비공식 자료 기준이며 실제와 다를 수 있습니다.</span>
        </div>
      </div>
    </div>
  );
};

export default RefineSelector;
