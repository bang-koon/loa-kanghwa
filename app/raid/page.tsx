import HomeClient from "@/app/components/HomeClient/HomeClient";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "로아 2부 레이드 보상 - 벨가르딘, 세르카, 지평의 성당 클골",
  description:
    "로스트아크 2부 벨가르딘, 세르카, 지평의 성당의 난이도별 클리어 골드, 귀속 골드, 더보기 골드와 입장 조건을 한눈에 확인하세요.",
};

export default function RaidPage() {
  return <HomeClient activeView="reward" />;
}
