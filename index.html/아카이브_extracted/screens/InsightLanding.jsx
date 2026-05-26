/* Insight Landing — fit-to-viewport 2-card overview */
const InsightLanding = ({ onNav }) => {
  const matchedSkills = [
    { skill: '고객 인사이트 도출',    desc: '30명 인터뷰 → 신규 페르소나 발굴' },
    { skill: '데이터 기반 캠페인 설계', desc: '텍스트 마이닝 → 전환율 +15%' },
    { skill: 'F&B 브랜드 기획',       desc: '잠바주스 산학협력 마케팅 전략' },
    { skill: '리더십 · 프로젝트 관리', desc: 'GRU 팀장 · KPI 3건 달성' },
  ];
  const weakSkills = [
    { skill: '글로벌 커뮤니케이션', desc: '영어 비즈니스 소통 · 학습 3개월차' },
    { skill: '시각적 콘텐츠 구현',  desc: 'Figma · Photoshop 활용 경험 부족' },
  ];

  return (
    <div>
      <Topbar crumbs={['Step 2', '직무/산업 분석']}/>
      <div className="fit-page">

        <div className="page-head">
          <div>
            <div className="eyebrow" style={{marginBottom: 4, color: 'var(--primary-hover)'}}>STEP 2 · 직무/산업 분석</div>
            <h1 className="page-title">잠바주스 · 2026 상반기 공채</h1>
            <div className="page-sub" style={{marginTop: 3, fontSize: 12.5}}>
              JD 분석 + DBpia 학술 데이터 기반 · 분석일 2026.05.21
            </div>
          </div>
          <button className="btn primary sm" onClick={() => onNav('resume')}>
            Step 3 자소서 작성 <Icon name="arrow-right" size={12}/>
          </button>
        </div>

        <div className="insight-landing-grid" style={{flex: 1, minHeight: 0, gap: 12}}>

          <div className="card insight-land-card" style={{padding: '14px 16px', minHeight: 0, overflow: 'hidden'}}>
            <div className="card-header" style={{marginBottom: 10}}>
              <div>
                <div className="eyebrow" style={{color: 'var(--primary-hover)', marginBottom: 4}}>Industry Navigator</div>
                <h3 className="card-title" style={{fontSize: 14.5}}>“공간 내 새로운 경험”이<br/>핵심 키워드입니다</h3>
              </div>
              <span className="tag mint">DBpia 5건</span>
            </div>

            <div style={{flex: 1, minHeight: 0, overflow: 'auto'}}>
              <p style={{fontSize: 13, color: 'var(--t-2)', lineHeight: 1.65, margin: '0 0 12px'}}>
                MZ세대 소비자는 메뉴·가격보다 <b style={{color: 'var(--ink)', fontWeight: 700}}>매장이 제공하는 비일상적 체험</b>을 브랜드 충성도의 1차 결정 요인으로 인식합니다.
              </p>

              <div style={{display:'flex', gap: 4, flexWrap:'wrap', marginBottom: 12}}>
                {['공간 경험', '브랜드 충성도', 'MZ세대', '비일상적 체험'].map((k, i) => (
                  <span key={i} className="tag" style={{fontSize: 10.5}}>{k}</span>
                ))}
              </div>

              <div style={{borderTop: '1px solid var(--line-2)', paddingTop: 10}}>
                <div className="eyebrow" style={{marginBottom: 6}}>참고 논문 (상위 2건)</div>
                {[
                  { t: '카페 공간 경험이 브랜드 충성도에 미치는 영향', m: '김지현 외 · 2025' },
                  { t: 'MZ세대 외식 소비 행동의 변화: 경험재 관점에서', m: '박서연, 이민호 · 2024' },
                ].map((p, i) => (
                  <div key={i} style={{display: 'flex', gap: 8, alignItems: 'flex-start', padding: '7px 0', borderBottom: i === 0 ? '1px solid var(--line-2)' : 'none'}}>
                    <span style={{fontSize: 10.5, color: 'var(--t-4)', fontWeight: 700, minWidth: 18, fontVariantNumeric: 'tabular-nums'}}>{String(i+1).padStart(2,'0')}</span>
                    <div>
                      <div style={{fontSize: 12.5, color: 'var(--t-1)', lineHeight: 1.5, fontWeight: 500}}>{p.t}</div>
                      <div style={{fontSize: 11, color: 'var(--t-4)', marginTop: 2}}>{p.m}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button className="btn primary sm" style={{width: '100%', justifyContent: 'center', marginTop: 10}} onClick={() => onNav('insightDetail')}>
              트렌드 자세히보기 <Icon name="arrow-right" size={12}/>
            </button>
          </div>

          <div className="card insight-land-card" style={{padding: '14px 16px', minHeight: 0, overflow: 'hidden'}}>
            <div className="card-header" style={{marginBottom: 10}}>
              <div>
                <div className="eyebrow" style={{color: 'var(--primary-hover)', marginBottom: 4}}>Career Navigator</div>
                <h3 className="card-title" style={{fontSize: 14.5}}>잠바주스 브랜드 마케터 매칭 결과</h3>
              </div>
              <span className="tag">JD 분석</span>
            </div>

            <div style={{flex: 1, minHeight: 0, overflow: 'auto'}}>
              <div style={{marginBottom: 10}}>
                <div style={{fontSize: 12, fontWeight: 700, color: 'var(--t-2)', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6}}>
                  <span style={{width: 6, height: 6, borderRadius: '50%', background: 'var(--primary)'}}/>
                  매칭된 역량 <span style={{color: 'var(--primary-hover)'}}>4개</span>
                </div>
                {matchedSkills.map((item, i) => (
                  <div key={i} style={{display: 'flex', alignItems: 'flex-start', gap: 8, padding: '5px 0', borderBottom: i < matchedSkills.length - 1 ? '1px solid var(--line-2)' : 'none'}}>
                    <Icon name="check" size={11} strokeWidth={2.5} style={{color: 'var(--primary)', marginTop: 4, flexShrink: 0}}/>
                    <div>
                      <div style={{fontSize: 12.5, fontWeight: 600, color: 'var(--ink)'}}>{item.skill}</div>
                      <div style={{fontSize: 11.5, color: 'var(--t-3)', marginTop: 1}}>{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div style={{marginTop: 12}}>
                <div style={{fontSize: 12, fontWeight: 700, color: 'var(--t-2)', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6}}>
                  <span style={{width: 6, height: 6, borderRadius: '50%', background: 'var(--t-4)'}}/>
                  보완 필요 <span style={{color: 'var(--t-3)'}}>2개</span>
                </div>
                {weakSkills.map((item, i) => (
                  <div key={i} style={{display: 'flex', alignItems: 'flex-start', gap: 8, padding: '5px 0', borderBottom: i === 0 ? '1px solid var(--line-2)' : 'none'}}>
                    <span style={{fontSize: 12, color: 'var(--t-4)', lineHeight: 1, marginTop: 3, flexShrink: 0}}>○</span>
                    <div>
                      <div style={{fontSize: 12.5, fontWeight: 600, color: 'var(--t-2)'}}>{item.skill}</div>
                      <div style={{fontSize: 11.5, color: 'var(--t-3)', marginTop: 1}}>{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button className="btn primary sm" style={{width: '100%', justifyContent: 'center', marginTop: 10}} onClick={() => onNav('insightMatch')}>
              매칭 결과 자세히보기 <Icon name="arrow-right" size={12}/>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

window.InsightLanding = InsightLanding;
