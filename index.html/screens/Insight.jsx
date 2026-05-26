/* Insight (Step 2 · 산업 트렌드) — fit-to-viewport */
const Insight = () => {
  const [activeTab, setActiveTab] = React.useState('trend');
  const [openFaq, setOpenFaq] = React.useState(0);

  const papers = [
    { t: '카페 공간 경험이 브랜드 충성도에 미치는 영향',          m: '김지현 외 · 2025' },
    { t: 'MZ세대 외식 소비 행동의 변화: 경험재 관점에서',           m: '박서연, 이민호 · 2024' },
    { t: '스페셜티 카페 vs 대중 카페: 타겟팅 전략 비교',            m: '정유진 · 2024' },
    { t: '브랜드 인지도 형성의 공간적 요인 분석',                   m: '최태원 외 · 2023' },
    { t: '국내 카페 산업의 소비자 인사이트 보고서',                 m: '한국외식산업연구원 · 2026' },
  ];

  const faqs = [
    { q: '이 트렌드를 제 경험에 어떻게 녹일 수 있나요?',
      a: <>잠바주스 산학 프로젝트에서 도출한 <b>"매장 내 체류 시간 × 결제 전환율"</b> 분석은 본 트렌드의 "공간 경험 → 충성도" 가설과 직접 연결됩니다. 자소서 1번 문항에서 "F&amp;B 브랜드 공간을 <b>경험 플랫폼</b>으로 재정의한 사례"로 풀어내면 JD가 요구하는 "고객 경험 설계 역량"과 정확히 매칭됩니다.</>,
      actions: ['Step 1 경험 연동', '자소서 활용 추천'] },
    { q: '실무적 리스크와 해결책은 무엇인가요?', a: null },
    { q: '자소서 어느 문항에 활용하면 좋을까요?', a: null },
  ];

  return (
    <div>
      <Topbar crumbs={['Step 2', '인사이트']}/>
      <div className="fit-page">

        <div style={{display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexShrink: 0, gap: 12}}>
          <div>
            <div className="eyebrow" style={{marginBottom: 4, color: 'var(--primary-hover)'}}>STEP 2 · 산업 트렌드</div>
            <h1 className="page-title">잠바주스 · 브랜드 마케터</h1>
            <div className="page-sub" style={{marginTop: 3, fontSize: 12.5}}>JD 분석 + DBpia 학술 데이터 기반 · 분석일 2026.05.21</div>
          </div>
          <div className="pill-tabs">
            <button className={`pill-tab ${activeTab === 'trend' ? 'active' : ''}`} onClick={() => setActiveTab('trend')} style={{padding: '6px 14px', fontSize: 12.5}}>산업 트렌드</button>
            <button className={`pill-tab ${activeTab === 'match' ? 'active' : ''}`} onClick={() => setActiveTab('match')} style={{padding: '6px 14px', fontSize: 12.5}}>매칭 진단</button>
          </div>
        </div>

        <div className="fit-scroll" style={{display: 'flex', flexDirection: 'column', gap: 12}}>

          {/* HERO */}
          <div className="hero-card hero-card--split" style={{padding: '16px 20px', marginBottom: 0, flexShrink: 0}}>
            <div className="hero-main" style={{paddingRight: 20}}>
              <div className="tags" style={{marginBottom: 8}}>
                <span className="tag mint">AI 리포트 요약</span>
                <span className="tag">DBpia 논문 5건</span>
              </div>
              <h2 style={{fontSize: 17, marginBottom: 8, lineHeight: 1.4}}>“공간 내 새로운 경험”이 카페 시장의 핵심 키워드입니다.</h2>
              <div className="sub-desc" style={{fontSize: 12.5, lineHeight: 1.6}}>
                MZ세대 소비자는 메뉴·가격보다 <b>매장이 제공하는 비일상적 체험</b>을 충성도의 1차 결정 요인으로 인식합니다.
              </div>
            </div>
            <div className="hero-stat" style={{width: 120, paddingLeft: 16}}>
              <div className="hs-n" style={{fontSize: 30}}>+38%</div>
              <div className="hs-l" style={{fontSize: 11.5}}>공간 경험 키워드<br/>언급량 YoY</div>
              <div className="hs-sub" style={{fontSize: 10}}>2024 → 2026</div>
            </div>
          </div>

          {/* Papers + ask */}
          <div className="insight-two-col" style={{marginBottom: 0, gap: 12, alignItems: 'stretch'}}>
            <div className="card" style={{padding: '14px 16px'}}>
              <div className="card-header" style={{marginBottom: 10}}>
                <div>
                  <h3 className="card-title" style={{fontSize: 14.5}}>참고 논문 5건</h3>
                  <div className="card-sub" style={{fontSize: 11.5}}>AI 분석에 사용한 학술 문헌</div>
                </div>
                <button className="btn sm" style={{padding: '4px 8px', fontSize: 11}}><Icon name="download" size={11}/> 인용</button>
              </div>
              <div>
                {papers.map((p, i) => (
                  <div key={i} className="paper-row" style={{padding: '7px 0', gap: 12, gridTemplateColumns: '28px 1fr auto'}}>
                    <div className="pn" style={{fontSize: 11.5}}>{String(i + 1).padStart(2, '0')}</div>
                    <div>
                      <div className="pt" style={{fontSize: 12.5, lineHeight: 1.4}}>{p.t}</div>
                      <div className="pm" style={{fontSize: 11.5, marginTop: 2}}>{p.m}</div>
                    </div>
                    <a className="pl" href="#" style={{padding: '4px 8px', fontSize: 11}}>DBpia <Icon name="arrow-up-right" size={10}/></a>
                  </div>
                ))}
              </div>
            </div>

            <div className="ask-bar ask-bar--panel" style={{padding: 14}}>
              <div className="lab" style={{fontSize: 12.5, marginBottom: 10}}>더 궁금한 점이 있나요?</div>
              <div className="ask-row">
                <input placeholder="예) 외식업계 글로벌 진출 사례" style={{padding: '8px 11px', fontSize: 12.5}}/>
                <button className="btn primary sm">전송</button>
              </div>
              <div style={{marginTop: 12}}>
                <div className="eyebrow" style={{marginBottom: 6}}>추천 질문</div>
                <div style={{display: 'flex', gap: 4, flexWrap: 'wrap'}}>
                  {['경쟁사 분석', '최근 소셜 언급량', '핵심 KPI'].map((q, i) => (
                    <button key={i} className="tag" style={{cursor: 'pointer', fontSize: 11}}>{q}</button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* FAQ */}
          <div className="card" style={{padding: '14px 16px'}}>
            <div className="card-header" style={{marginBottom: 8}}>
              <div>
                <h3 className="card-title" style={{fontSize: 14.5}}>자주 묻는 질문</h3>
                <div className="card-sub" style={{fontSize: 11.5}}>AI가 정주아님의 경험을 바탕으로 미리 분석했습니다</div>
              </div>
            </div>
            <div>
              {faqs.map((f, i) => (
                <div key={i} className={`faq-item ${openFaq === i ? 'open' : ''}`}>
                  <button className="faq-q" onClick={() => setOpenFaq(openFaq === i ? -1 : i)} style={{padding: '12px 0', alignItems: 'baseline', gap: 6}}>
                    <div className="q-tag" style={{fontSize: 12, fontWeight: 700}}>Q{i + 1}</div>
                    <div className="q-text" style={{fontSize: 13}}>{f.q}</div>
                    <Icon name="chevron-down" size={15} className="q-arrow"/>
                  </button>
                  {openFaq === i && f.a && (
                    <div className="faq-a" style={{paddingBottom: 14, fontSize: 12.5, lineHeight: 1.65}}>
                      {f.a}
                      {f.actions && (
                        <div className="actions">
                          {f.actions.map((a, j) => (
                            <button key={j} className="action-tag" style={{padding: '5px 10px', fontSize: 11.5}}>
                              <Icon name="link" size={10}/> {a}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

window.Insight = Insight;
