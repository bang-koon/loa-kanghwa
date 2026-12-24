"use client";

import { useState } from "react";
import RefineSelector from "../RefineSelector/RefineSelector";
import Reward from "../Reward/Reward";
import Board from "../Board/Board";
import styles from "./HomeClient.module.scss";
import { MaterialPrices } from "@/app/lib/types";

interface MainContentProps {
  materials?: MaterialPrices;
  activeView: "reward" | "calculator";
}

export default function HomeClient({ materials, activeView }: MainContentProps) {
  const [refineSelection, setRefineSelection] = useState<Record<string, Set<number>>>({});

  return (
    <div className={styles.homeClientContainer}>
      {activeView === "reward" ? (
        <Reward />
      ) : materials ? (
        <>
          <RefineSelector selection={refineSelection} setSelection={setRefineSelection} />
          <Board selection={refineSelection} materials={materials} />
        </>
      ) : null}
    </div>
  );
}
