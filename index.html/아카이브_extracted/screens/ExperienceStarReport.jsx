/* Experience STAR Report — 3-column STAR cards (fit-to-viewport) */
const ExperienceStarReport = ({ onNav }) => {
  const reports = [
    { num: 1, title: '더브레드블루 산학협력 공모전 수상',
      desc: '타겟 상권 분석 기반으로 실무에 즉각 적용 가능한 브랜드 프로모션 전략을 기획해 성과를 낸 경험입니다.',
      s: '더브레드블루 산학협력에 참여하여 브랜드 프로모션 기획을 담당',
      t: '브랜드 특성을 살린 입지 분석 및 오프라인 프로모션 전략 수립',
      a: '상권 분석을 바탕으로 타겟 고객 맞춤 프로모션 기획',
      r: '실무 적용 가능성을 인정받아 경쟁 PT에서 수상' },
    { num: 2, title: '그랜드 하얏트 데이케이션 패키지 기획',
      desc: '라이프스타일 크리에이터 타겟을 설정하고, 매력적인 브랜드 경험 패키지와 가격 전략을 설계한 경험입니다.',
      s: '그랜드 하얏트 서울의 공간을 활용한 새로운 브랜드 콘텐츠 전략 기획',
      t: '라이프스타일 크리에이터 타겟의 상품·가격 전략 설계',
      a: '타겟 니즈에 맞춘 패키지 구성, 가격 추정으로 수익성 책정',
      r: '명확한 타겟팅과 가격 전략 기반 브랜드 경험 패키지 도출' },
    { num: 3, title: '잠바주스 브랜드 경험(BX) 전략 기획',
      desc: "8개 매장의 현장 인터뷰로 타겟을 재정의하고 '새로운 경험'을 원하는 고객의 니즈를 저격한 경험입니다.",
      s: '잠바주스 신규 브랜드 전략 기획을 위해 8개 매장에서 현장 인터뷰 진행',
      t: '새로운 경험을 추구하는 일반 고객 타겟 맞춤형 전략 수립',
      a: '인터뷰 데이터 기반 타겟 니즈 분석 및 기획 전개',
      r: '실효성 있는 브랜드 전략 방향 완성' },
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

              <div className="sr-items" style={{gap: 8}}>
                {[
                  { key: 'S', text: r.s },
                  { key: 'T', text: r.t },
                  { key: 'A', text: r.a },
                  { key: 'R', text: r.r },
                ].map(({ key, text }) => (
                  <div key={key} className="sr-item">
                    <div className="sr-key" style={{width: 20, height: 20, fontSize: 10.5}}>{key}</div>
                    <div className="sr-text" style={{fontSize: 12, lineHeight: 1.6}}>{text}</div>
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
