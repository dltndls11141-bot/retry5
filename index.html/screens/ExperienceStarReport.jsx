/* Experience STAR Report — 3-column STAR cards (fit-to-viewport) */
const ExperienceStarReport = ({ onNav }) => {
  const reports = [
    { num: 1, title: '더브레드블루 산학협력 공모전 수상',
      desc: '타겟 상권 분석 기반으로 실무에 즉각 적용 가능한 브랜드 프로모션 전략을 기획해 성과를 낸 경험입니다.',
      s: '2024년 3월, 더브레드블루 산학협력 공모전에 팀원 4명으로 참가. 브랜드가 강남·성수 외 신규 상권 진출을 검토 중이었으며, 담당자로부터 "우리 브랜드 핵심 고객이 누구인지 모르겠다"는 인사이트를 받아 타겟 재정의를 팀 과제로 삼음.',
      t: '브랜드 특성(아티장 베이커리 + 라이프스타일 컨셉)을 살린 신규 상권 입지 분석과, 타겟 고객 맞춤형 오프라인 프로모션 전략을 4주 내 수립. "왜 더브레드블루여야 하는가"를 데이터로 설득.',
      a: '서울 12개 상권 유동인구·임대료·경쟁밀도 분석 → 홍대·연남·성수 2호점 후보 선정. "창의직군 2535 여성" 페르소나 3종 설정. 해당 타겟 밀집 장소(공방·독립서점·편집숍) 연계 팝업 기획 및 인스타그램 UGC 캠페인·멤버십 번들 제안.',
      r: '경쟁 PT 1위. 담당자 "타겟 설정과 입지 분석의 연결고리가 인상적"이라는 피드백 수령. 제안한 홍대 상권 팝업 기획이 브랜드 내부에서 실제 파일럿으로 검토됨.' },
    { num: 2, title: '그랜드 하얏트 데이케이션 패키지 기획',
      desc: '라이프스타일 크리에이터 타겟을 설정하고, 매력적인 브랜드 경험 패키지와 가격 전략을 설계한 경험입니다.',
      s: '2023년 11월 호텔 마케팅 강의 연계 프로젝트로, 그랜드 하얏트 서울의 낮 시간대(10~17시) 유휴 공간 수익화 방안 기획. 코로나 이후 부대시설 이용률이 평균 34% 감소한 배경에서 "공간 경험의 재발견"을 컨셉으로 접근.',
      t: '호텔 기존 타겟(비즈니스·가족)과 다른 신규 세그먼트를 발굴해 낮 시간 유휴 공간 매출을 20% 이상 제고할 수 있는 패키지 상품과 가격 전략 설계. 시장 유사 상품 대비 차별화 포인트 명확화.',
      a: '라이프스타일 크리에이터(팔로워 1~10만) 인터뷰 5건 → "프리미엄 작업 공간 + 콘텐츠 배경지 니즈" 도출. 데이케이션 패키지 3종 설계(크리에이터 워크스페이스·촬영 스튜디오 대관·웰니스 데이). 유사 상품 리서치 기반 가격 추정(₩89,000~198,000).',
      r: '강의 내 최우수 발표 선정. 교수 피드백 "가격 설정 근거와 타겟 페르소나 연결이 구체적". 2024년 실제 시티호텔 데이케이션 패키지 트렌드화로 트렌드 예측력 입증.' },
    { num: 3, title: '잠바주스 브랜드 경험(BX) 전략 기획',
      desc: "8개 매장의 현장 인터뷰로 타겟을 재정의하고 '새로운 경험'을 원하는 고객의 니즈를 저격한 경험입니다.",
      s: '2024년 4월 잠바주스 산학협력에서 기존 메뉴 전략 중심 접근을 버리고 BX(브랜드 경험) 전략 전환을 제안. 8개 매장 방문·고객 30명 인터뷰 결과 "메뉴보다 공간 분위기·직원 에너지 때문에 재방문한다"는 인사이트를 팀 전략 핵심으로 채택.',
      t: '"Experience Seeker(경험 탐색형 MZ 2535)"를 핵심 타겟으로 재정의하고, 매장 내 체험과 커뮤니티 형성으로 브랜드 충성도를 높이는 BX 전략 수립. 기존 가격·메뉴 중심 KPI에서 재방문율·SNS 언급량 중심으로 지표 전환 제안.',
      a: '인터뷰 30건 데이터 Affinity Diagram으로 클러스터링 → 핵심 니즈 3가지 도출. BX 전략 3축 기획: ① 매장별 시즌 테마 팝업 공간화 ② 커뮤니티 멤버십 "JJ CREW" 도입 ③ 직원 브랜드 앰배서더 프로그램. 경쟁사 대비 포지셔닝 맵 작성.',
      r: '"가장 설득력 있는 타겟 재정의"라는 심사 피드백 수령. 잠바주스 실무 담당자 "JJ CREW 멤버십 아이디어 검토하겠다" 언급. 팀 발표 전체 섹션 중 BX 전략 파트가 최고 점수 획득.' },
  ];

  return (
    <div>
      <Topbar crumbs={['Step 1', '경험정리', 'STAR 레포트']}/>
      <div className="fit-page">

        <div className="page-head">
          <div>
            <div className="eyebrow" style={{marginBottom: 4, color: 'var(--primary-hover)'}}>STEP 1 · 경험정리</div>
            <h1 className="page-title">정주아님 경험 기반 STAR 레포트</h1>
            <div className="page-sub" style={{marginTop: 3, fontSize: 12.5}}>
              AI가 경험을 STAR 구조로 분석한 결과입니다 · 총 {reports.length}건
            </div>
          </div>
          <div style={{display:'flex', gap: 6}}>
            <button className="btn sm"><Icon name="file-text" size={12}/> 다운로드</button>
            <button className="btn primary sm" onClick={() => onNav && onNav('insight')}>
              Step 2로 이동 <Icon name="arrow-right" size={12}/>
            </button>
          </div>
        </div>

        <div className="sr-grid" style={{flex: 1, minHeight: 0, gap: 12}}>
          {reports.map((r) => (
            <div key={r.num} className="sr-col card" style={{padding: '14px 16px', minHeight: 0, overflow: 'auto'}}>
              <div style={{display: 'flex', alignItems: 'flex-start', gap: 10, marginBottom: 4}}>
                <div className="sr-num" style={{width: 28, height: 28, fontSize: 12.5}}>{r.num}</div>
                <div style={{flex: 1, paddingTop: 4}}>
                  <div className="sr-title" style={{fontSize: 13.5}}>{r.title}</div>
                </div>
              </div>
              <div className="sr-desc" style={{fontSize: 12, marginBottom: 8}}>{r.desc}</div>

              <div style={{display: 'flex', flexDirection: 'column', gap: 6, flex: 1}}>
                {[
                  { key: 'S', label: 'Situation', text: r.s, bg: 'var(--primary-06)', border: 'var(--primary-border)' },
                  { key: 'T', label: 'Task',      text: r.t, bg: 'var(--surface-2)',  border: 'var(--line)' },
                  { key: 'A', label: 'Action',    text: r.a, bg: 'var(--surface-2)',  border: 'var(--line)' },
                  { key: 'R', label: 'Result',    text: r.r, bg: 'var(--primary-06)', border: 'var(--primary-border)' },
                ].map(({ key, label, text, bg, border }) => (
                  <div key={key} style={{background: bg, border: `1px solid ${border}`, borderRadius: 'var(--r-1)', padding: '8px 10px', flex: 1}}>
                    <div style={{display: 'flex', alignItems: 'center', gap: 6, marginBottom: 5}}>
                      <div className="sr-key" style={{width: 18, height: 18, fontSize: 9.5, flexShrink: 0}}>{key}</div>
                      <span style={{fontSize: 10, fontWeight: 700, color: 'var(--t-3)', letterSpacing: '0.06em', textTransform: 'uppercase'}}>{label}</span>
                    </div>
                    <div style={{fontSize: 11.5, lineHeight: 1.65, color: 'var(--t-1)'}}>{text}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

window.ExperienceStarReport = ExperienceStarReport;
