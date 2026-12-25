import HomeClient from "@/app/components/HomeClient/HomeClient";
import { getMaterialPrice } from "@/app/api/getMaterialPrice/getMaterialPrice";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "로아 슬롯 재련 계산기 - 구간별 평균 비용",
  description:
    "로스트아크 2부 슬롯 재련의 구간별 평균 비용을 현재 시세로 계산합니다. 위대한 불씨와 위대한 바늘을 넣을 때와 안 넣을 때를 비교하세요.",
};

export default async function RefinePage() {
  const materials = await getMaterialPrice();

  return <HomeClient materials={materials} activeView="calculator" />;
}
