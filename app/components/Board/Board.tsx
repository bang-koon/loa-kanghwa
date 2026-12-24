import { useMemo, useState } from "react";
import Image from "next/image";
import styles from "./Board.module.scss";
import { calculateSlotRefine, Strategy } from "@/app/lib/slotRefine/calculate";
import { MATERIAL_ICONS } from "@/app/lib/slotRefine/data";
import { MaterialPrices } from "@/app/lib/types";

interface BoardProps {
  selection: Record<string, Set<number>>;
  materials: MaterialPrices;
}

const STRATEGIES: { id: Strategy; label: string }[] = [
  { id: "optimal", label: "최저 비용" },
  { id: "none", label: "안 넣음" },
  { id: "always", label: "매번 넣음" },
];

const formatNumber = (value: number, maximumFractionDigits = 0) =>
  value.toLocaleString("ko-KR", { maximumFractionDigits });

const Board = ({ selection, materials: { prices, updatedAt } }: BoardProps) => {
  const [strategy, setStrategy] = useState<Strategy>("optimal");
  const [owned, setOwned] = useState<Record<string, number>>({});

  const results = useMemo(
    () => ({
      optimal: calculateSlotRefine(selection, prices, "optimal"),
      none: calculateSlotRefine(selection, prices, "none"),
      always: calculateSlotRefine(selection, prices, "always"),
    }),
    [selection, prices],
  );

  const current = results[strategy];
  if (!current.cost) return null;

  const rows = Object.entries(current.materials).filter(([, amount]) => amount > 0);
  const remainingCost = (name: string, amount: number) => Math.max(0, amount - (owned[name] || 0)) * prices[name];
  const totalGold = rows.reduce((sum, [name, amount]) => sum + remainingCost(name, amount), 0);

  const handleOwnedChange = (name: string, value: string) => {
    setOwned(prev => ({ ...prev, [name]: Number(value.replace(/\D/g, "")) }));
  };

  return (
    <div className={styles.board}>
      <div className={styles.strategyLabel}>위대한 불씨 · 위대한 바늘</div>
      <div className={styles.strategies}>
        {STRATEGIES.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            aria-pressed={strategy === id}
            className={`${styles.strategy} ${strategy === id ? styles.active : ""}`}
            onClick={() => setStrategy(id)}
          >
            <span>{label}</span>
            <strong>{formatNumber(results[id].cost)}</strong>
          </button>
        ))}
      </div>
      <div className={styles.materialContainer}>
        <div className={styles.materialHeader}>
          <div className={`${styles.image} ${styles.cell}`}></div>
          <div className={styles.cell}>재료명</div>
          <div className={styles.cell}>필요량</div>
          <div className={styles.cell}>소유량</div>
          <div className={styles.cell}>재료별 가격(개당)</div>
        </div>
        {rows.map(([name, amount]) => (
          <div key={name} className={styles.materialColumn}>
            <div className={`${styles.image} ${styles.cell}`}>
              <Image src={MATERIAL_ICONS[name]} alt="" width={44} height={44} unoptimized />
            </div>
            <div className={styles.cell}>{name}</div>
            <div className={styles.cell}>{formatNumber(amount)}</div>
            <div className={styles.cell}>
              <input
                className={styles.owned}
                type="text"
                inputMode="numeric"
                aria-label={`${name} 소유량`}
                value={owned[name] || ""}
                onChange={e => handleOwnedChange(name, e.target.value)}
              />
            </div>
            <div className={styles.materialPriceCell}>
              {formatNumber(remainingCost(name, amount))}
              <div className={styles.peacePrice}>({formatNumber(prices[name], 2)})</div>
            </div>
          </div>
        ))}
      </div>
      <div className={styles.subInfo}>
        <span>실링 {formatNumber(current.silver)} (골드 합계에서 제외)</span>
        <span>
          시세 기준{" "}
          {new Date(updatedAt).toLocaleString("ko-KR", {
            timeZone: "Asia/Seoul",
            dateStyle: "short",
            timeStyle: "short",
          })}
        </span>
      </div>
      <div className={styles.totalGold}>평균 비용: {formatNumber(totalGold)}</div>
    </div>
  );
};

export default Board;
