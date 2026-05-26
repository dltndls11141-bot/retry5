/* Experience (커리어 프로필) — fit-to-viewport */

const Experience = ({ onNav }) => {
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(t);
  }, []);

  if (loading) {
    return (
      <div>
        <Topbar crumbs={['Step 1', '경험정리', '커리어 프로필']}/>
        <div className="loading-screen">
          <div className="loading-spinner"/>
          <div style={{fontSize: 14, color: 'var(--t-2)', marginTop: 4, fontWeight: 500}}>
            경험을 분석하고 있습니다…
          </div>
          <div style={{fontSize: 12, color: 'var(--t-4)', letterSpacing: '0.04em'}}>
            DBpia AI · STAR 구조 분석 중
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <Topbar crumbs={['Step 1', '경험정리', '커리어 프로필']}/>
      <div className="fit-page">

        {/* Header */}
        <div className="page-head">
          <div>
            <div className="eyebrow" style={{marginBottom: 4, color: 'var(--primary-hover)'}}>
              STEP 1 · 경험정리
            </div>
            <h1 className="page-title">정주아님의 커리어 프로필</h1>
            <div className="page-sub" style={{marginTop: 3, fontSize: 12.5}}>
              총 11개의 경험을 STAR 구조로 분석했습니다.
            </div>
          </div>
          <div style={{display:'flex', gap: 6}}>
            <button className="btn sm"><Icon name="rotate" size={12}/> 재분석</button>
            <button className="btn primary sm" onClick={() => onNav && onNav('insight')}>
              Step 2로 이동 <Icon name="arrow-right" size={12}/>
            </button>
          </div>
        </div>

        {/* AI 추천 직무 — inline pill */}
        <div className="recommend-card recommend-card--inline" style={{padding: '10px 16px', flexShrink: 0}}>
          <div className="rec-label">AI 추천 직무 1순위</div>
          <div className="rec-divider-v"/>
          <div className="rec-value">브랜드 마케팅 및 기획</div>
          <div className="rec-divider-v"/>
          <div className="rec-chips">
            <span className="tag mint">데이터 분석</span>
            <span className="tag mint">F&amp;B 전략</span>
            <span className="tag mint">고객 경험 설계</span>
          </div>
        </div>

        {/* 2-col 강점/보완 + AI 인사이트, scroll inside */}
        <div className="fit-scroll" style={{display: 'flex', flexDirection: 'column', gap: 12}}>

          <div className="two-col" style={{gap: 12}}>
            <div className="card" style={{padding: '14px 16px'}}>
              <div className="card-header" style={{marginBottom: 10}}>
                <div>
                  <h3 className="card-title" style={{fontSize: 14.5}}>강점 역량</h3>
                  <div className="card-sub" style={{fontSize: 11.5}}>AI 분석 상위 3개</div>
                </div>
                <span className="tag mint">상위 3</span>
              </div>
              <ul className="bullet-list bullet-list--compact">
                <li>
                  <b>데이터 기반 기획력</b>
                  <span className="meta">고객 로그 분석 → 인사이트 도출 · 전환율 +15%</span>
                </li>
                <li>
                  <b>타겟 맞춤형 전략 도출</b>
                  <span className="meta">F&amp;B 브랜드 페르소나 기획 · 캠페인 메시지 설계</span>
                </li>
                <li>
                  <b>리더십 · 조직 운영</b>
                  <span className="meta">GRU 학회 팀장 · 12명 · 분기 KPI 3개 달성</span>
                </li>
              </ul>
            </div>

            <div className="card" style={{padding: '14px 16px'}}>
              <div className="card-header" style={{marginBottom: 10}}>
                <div>
                  <h3 className="card-title" style={{fontSize: 14.5}}>보완 필요</h3>
                  <div className="card-sub" style={{fontSize: 11.5}}>Step 4에서 별도 코칭</div>
                </div>
                <span className="tag">상위 2</span>
              </div>
              <ul className="bullet-list bullet-list--compact muted">
                <li>
                  <b>글로벌 커뮤니케이션</b>
                  <span className="meta">영어 비즈니스 소통 · 학습 3개월차</span>
                </li>
                <li>
                  <b>시각적 콘텐츠 구현</b>
                  <span className="meta">Figma · Photoshop · 추천 코스 4건</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="card" style={{padding: '14px 16px'}}>
            <div className="card-header" style={{marginBottom: 10}}>
              <div>
                <h3 className="card-title" style={{fontSize: 14.5}}>AI 인사이트</h3>
                <div className="card-sub" style={{fontSize: 11.5}}>경험을 학술 데이터와 교차 분석</div>
              </div>
              <span className="tag">DBpia 논문 3건 참조</span>
            </div>
            <div className="insight-bullets" style={{gap: 8}}>
              <div className="insight-row insight-row--compact" style={{padding: '10px 12px'}}>
                <div className="num">1</div>
                <div className="body" style={{fontSize: 13}}>
                  <b>잠바주스 산학 프로젝트의 "고객 페인포인트 도출 → 타겟 전환" 흐름</b>은 외식/F&amp;B 마케터 직무에서 가장 자주 요구되는 역량 패턴입니다. 잠바주스·CJ프레시웨이 JD 매칭률 84% 이상.
                </div>
              </div>
              <div className="insight-row insight-row--compact" style={{padding: '10px 12px'}}>
                <div className="num">2</div>
                <div className="body" style={{fontSize: 13}}>
                  GRU 학회 팀장 경험은 정량 KPI 3건으로 정리되어 있습니다. <b>"무엇을 했는가" 대신 "수치로 무엇이 변했는가"</b> 프레임이 더 강력합니다.
                </div>
              </div>
              <div className="insight-row insight-row--compact" style={{padding: '10px 12px'}}>
                <div className="num">3</div>
                <div className="body" style={{fontSize: 13}}>
                  데이터 분석 공모전을 통해 <b>Python 텍스트 마이닝 역량</b>이 검증되었습니다. JD의 "디지털 마케팅 데이터 분석"과 직접 연결.
                </div>
              </div>
            </div>
          </div>

        </div>

        <div className="fit-actions" style={{display: 'flex', gap: 8, justifyContent: 'flex-end'}}>
          <button className="btn sm"><Icon name="file-text" size={12}/> 분석 리포트 다운로드</button>
          <button className="btn primary sm" onClick={() => onNav && onNav('insight')}>
            Step 2 산업 트렌드 분석 <Icon name="arrow-right" size={12}/>
          </button>
        </div>

      </div>
    </div>
  );
};

window.Experience = Experience;
