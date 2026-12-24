import styles from "./page.module.scss";
import Link from "next/link";

export default async function Home() {
  return (
    <main className={styles.container}>
      <section className={styles.heroSection}>
        <div className={styles.heroTextWrapper}>
          <h1 className={styles.mainTitle}>loa-koon</h1>
          <p className={styles.subTitle}>로스트아크 2부 슬롯 재련 비용 및 레이드 보상 정보</p>
        </div>
        <section className={styles.selectionButtonsSection}>
          <div className={styles.selectionButtons}>
            <Link href="/refine" className={styles.button}>
              <span className={styles.buttonTitle}>슬롯 재련 계산기</span>
              <span className={styles.buttonDescription}>
                현재 시세를 기준으로 원하는 구간의 평균 비용과 재료를 계산합니다.
              </span>
            </Link>
            <Link href="/raid" className={styles.button}>
              <span className={styles.buttonTitle}>레이드 보상</span>
              <span className={styles.buttonDescription}>레이드 보상 목록을 확인합니다.</span>
            </Link>
          </div>
        </section>
      </section>

      <section className={styles.infoSection}>
        <h2>ㅤ공지</h2>
        <p>ㅤ • 위대한 불씨·바늘을 넣을 때와 안 넣을 때를 비교해 가장 싼 평균 비용을 보여줍니다.</p>
        <p>ㅤ • 재련 확률과 비용은 공식 발표가 없어 팬사이트 값을 사용하며, 확인하지 못한 단계는 선택할 수 없습니다.</p>
        <p>ㅤ • 구간별 재련 비용에 특화됐기에 단계별 상세한 강화 방법을 보고 싶다면 icepeng 을 추천합니다!</p>
        {/* <Link href="/notices" className={styles.moreLink}>
          더 많은 공지 보기
        </Link> */}
      </section>

      <section className={styles.infoSection}>
        <h2>ㅤ최근 패치내역</h2>
        <p>
          <span className={styles.patchDate}>ㅤ • 2026년 12월 24일</span> 2부 슬롯 재련 계산기와 레이드 보상 적용, 상급 재련 종료
        </p>
        <p>
          <span className={styles.patchDate}>ㅤ • 2026년 08월 12일</span> 완갑 업데이트
        </p>
        <p>
          <span className={styles.patchDate}>ㅤ • 2026년 06월 29일</span> 상재 완화 패치 적용
        </p>
        <p>
          <span className={styles.patchDate}>ㅤ • 2026년 04월 5일</span> 4티어 상위 고대 데이터 추가
        </p>
        <Link href="/patch-notes" className={styles.moreLink}>
          더 많은 패치내역 보기
        </Link>
      </section>
    </main>
  );
}
