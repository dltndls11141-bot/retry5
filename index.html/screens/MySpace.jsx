/* MySpace — Fit-to-viewport dashboard
   Each of 4 cards fits inside 2×2 grid that fills viewport. */

const RadarChart = ({ data, size = 120, max = 100, pad = 36 }) => {
  const total = size + pad * 2;
  const cx = total / 2, cy = total / 2;
  const r = size * 0.36;
  const n = data.length;
  const angle = i => (-Math.PI / 2) + (i * 2 * Math.PI / n);

  const point   = (val, i) => { const a = angle(i); return [cx + r * (val/max) * Math.cos(a), cy + r * (val/max) * Math.sin(a)]; };
  const axisEnd = i => { const a = angle(i); return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; };
  const labelPos= i => { const a = angle(i); return [cx + (r + 24) * Math.cos(a), cy + (r + 24) * Math.sin(a)]; };

  const rings = [0.25, 0.5, 0.75, 1].map(f =>
    data.map((_, i) => {
      const a = angle(i);
      return [cx + r * f * Math.cos(a), cy + r * f * Math.sin(a)];
    }).map(p => p.join(',')).join(' ')
  );

  const avgVals = [62, 65, 70, 58, 66];
  const avgPts  = avgVals.map((v, i) => point(v, i).join(',')).join(' ');
  const polyPts = data.map((d, i) => point(d.value, i).join(',')).join(' ');

  return (
    <svg width="100%" height="100%" viewBox={`0 0 ${total} ${total}`} preserveAspectRatio="xMidYMid meet" style={{maxHeight: '100%', maxWidth: '100%'}}>
      {rings.map((p, i) => <polygon key={i} points={p} fill="none" stroke="#EEF0F4" strokeWidth="1"/>)}
      {data.map((_, i) => {
        const [ex, ey] = axisEnd(i);
        return <line key={i} x1={cx} y1={cy} x2={ex} y2={ey} stroke="#EEF0F4" strokeWidth="1"/>;
      })}
      <polygon points={avgPts} fill="rgba(0,0,0,0.025)" stroke="#C8CBD3" strokeWidth="1.5" strokeDasharray="3,3" strokeLinejoin="round"/>
      <polygon points={polyPts} fill="rgba(37,65,178,0.12)" stroke="#2541B2" strokeWidth="2.5" strokeLinejoin="round"/>
      {data.map((d, i) => {
        const [px, py] = point(d.value, i);
        return <circle key={i} cx={px} cy={py} r="2.8" fill="#2541B2" stroke="#fff" strokeWidth="1.5"/>;
      })}
      {data.map((d, i) => {
        const [lx, ly] = labelPos(i);
        const a = angle(i);
        let anchor = 'middle';
        if (Math.cos(a) > 0.25) anchor = 'start';
        else if (Math.cos(a) < -0.25) anchor = 'end';
        return (
          <text key={i} x={lx} y={ly + 4} fontSize="9.5" fontWeight="600" fill="#4A4E60" textAnchor={anchor}>
            {d.label}
          </text>
        );
      })}
    </svg>
  );
};

const MySpace = ({ onNav }) => {
  const radarData = [
    { label: '기획력', value: 93 },
    { label: '분석력', value: 76 },
    { label: '소통력', value: 44 },
    { label: '리더십', value: 84 },
    { label: '실행력', value: 31 },
  ];

  const timeline = [
    { month: '2026.05', current: true, items: [{ t: '잠바주스 결과 발표', cat: '마케팅', highlight: true }] },
    { month: '2026.04', items: [{ t: '잠바주스 산학', cat: '마케팅', highlight: true }, { t: '영어 회화 시작', cat: '학습' }] },
    { month: '2026.03', items: [{ t: '논문 리뷰 3건', cat: '학술' }] },
    { month: '2026.02', items: [{ t: 'GRU 팀장 선임', cat: '학회' }, { t: 'SQL 부트캠프', cat: '데이터' }] },
    { month: '2026.01', items: [{ t: '외식산업 봉사', cat: '봉사' }] },
    { month: '2025.12', items: [{ t: '데이터 분석 공모전', cat: '데이터' }] },
    { month: '2025.11', items: [{ t: 'GRU 학회 가입', cat: '학술' }] },
  ];

  const expBreakdown = [
    { cat: '프로젝트',   n: 3 },
    { cat: '봉사·심화',  n: 3 },
    { cat: '데이터',     n: 2 },
    { cat: '공모전',     n: 2 },
    { cat: '학회',       n: 1 },
  ];

  const hopeJobs = [
    { n: '01', job: '브랜드 마케팅', match: 91, tags: ['기획력', '데이터 분석'] },
    { n: '02', job: 'F&B 기획',      match: 84, tags: ['마케팅', 'F&B'] },
    { n: '03', job: 'CX 전략',       match: 76, tags: ['커뮤니케이션'] },
  ];

  return (
    <div>
      <Topbar crumbs={['My Space']}/>
      <div className="myspace-fit">

        {/* ── Page header (compact) ───────────────────── */}
        <div className="page-head">
          <div>
            <div className="eyebrow" style={{marginBottom: 3, color: 'var(--primary-hover)'}}>DASHBOARD</div>
            <h1 className="page-title" style={{fontSize: 22, lineHeight: 1.2}}>안녕하세요, 정주아님</h1>
            <div className="page-sub" style={{fontSize: 12, marginTop: 2}}>
              11개의 경험과 3개의 자소서가 분석되었습니다.
            </div>
          </div>
          <div style={{display: 'flex', gap: 6}}>
            <button className="btn sm" onClick={() => onNav && onNav('experienceFile')}>
              <Icon name="plus" size={12}/> 경험 추가
            </button>
            <button className="btn primary sm">
              <Icon name="sparkle" size={12}/> AI 리포트 생성
            </button>
          </div>
        </div>

        {/* ── 2×2 dashboard grid ──────────────────────── */}
        <div className="dash-grid">

          {/* ▼ TOP LEFT — 역량 레이더 (chart + side stats) */}
          <div className="card card--hero">
            <div className="card-header">
              <div>
                <h3 className="card-title">역량 레이더</h3>
                <div className="card-sub">11개 경험 기반 AI 분석</div>
              </div>
              <span className="tag mint">AI 측정</span>
            </div>

            <div className="radar-body">
              <div style={{display:'flex', alignItems:'center', justifyContent:'center', minWidth: 0, flexShrink: 0}}>
                <RadarChart data={radarData} size={120} pad={36}/>
              </div>
              <div className="radar-side">
                <div className="radar-side-row">
                  <span className="rs-side-lab">가장 강한 역량</span>
                  <span className="rs-side-val rs-side-val--strong">기획력 <span style={{color:'var(--t-3)', fontSize:11, fontWeight:500}}>93</span></span>
                </div>
                <div className="radar-side-row">
                  <span className="rs-side-lab">보완 필요</span>
                  <span className="rs-side-val">실행력 <span style={{color:'var(--t-3)', fontSize:11, fontWeight:500}}>31</span></span>
                </div>
                <div className="radar-mini-legend">
                  <span className="rl-item"><span className="rl-dot--mint"/>내 점수</span>
                  <span className="rl-item"><span className="rl-dash"/>업계 평균</span>
                </div>
              </div>
            </div>
          </div>

          {/* ▼ TOP RIGHT — 타임라인 */}
          <div className="card tl-card">
            <div className="card-header">
              <div>
                <h3 className="card-title">내 타임라인</h3>
                <div className="card-sub">최근 7개월 활동 흐름</div>
              </div>
              <button className="btn sm ghost" style={{padding: '3px 7px', fontSize: 11}}>
                전체보기 <Icon name="chevron-right" size={11}/>
              </button>
            </div>

            <div className="htl-scroll">
              <div className="htl-track">
                <div className="htl-line"/>
                {timeline.map((col, i) => (
                  <div key={i} className={`htl-node ${col.current ? 'current' : ''}`}>
                    <div className="htl-date">{col.month}</div>
                    <div className="htl-dot"/>
                    <div className="htl-events">
                      {col.items.map((item, j) => (
                        <div key={j} className={`htl-event ${item.highlight ? 'highlight' : ''}`}>
                          <div className="htl-t">{item.t}</div>
                          <span className="htl-cat">{item.cat}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ▼ BOTTOM LEFT — 희망 직무 */}
          <div className="card">
            <div className="card-header">
              <div>
                <h3 className="card-title">희망 직무</h3>
                <div className="card-sub">AI 매칭률 순으로 정렬</div>
              </div>
              <button className="btn sm" style={{padding: '4px 9px', fontSize: 11.5}}>편집</button>
            </div>

            <div className="hope-list">
              {hopeJobs.map((item, i) => (
                <div key={i} className="hope-row">
                  <div className="hope-top">
                    <div className="hope-name">
                      <span className="hope-num">{item.n}</span>
                      <span className="hope-job">{item.job}</span>
                      <span className="hope-tags">· {item.tags.join(' · ')}</span>
                    </div>
                    <span className="hope-pct">{item.match}%</span>
                  </div>
                  <div className="hope-bar">
                    <div style={{width: `${item.match}%`}}/>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ▼ BOTTOM RIGHT — 커리어 현황 */}
          <div className="card cic-card">
            <div className="cic-title-row">
              <div className="col-icon"><Icon name="file-text" size={13}/></div>
              <span className="cic-title">커리어 현황</span>
              <div style={{flex:1}}/>
              <div className="cic-summary" style={{margin:0, padding:0, border:0}}>
                {[{n: '11', l: '경험'}, {n: '6', l: 'JD'}, {n: '3', l: '자소서'}, {n: '4곳', l: '지원'}].map((s, i) => (
                  <span key={i} className="career-pill-xs" style={{fontSize: 11}}><b>{s.n}</b> {s.l}</span>
                ))}
              </div>
            </div>
            <div className="cic-breakdown">
              <div className="eb-header">경험 유형 분포</div>
              <div className="cic-breakdown-list">
                {expBreakdown.map((b, i) => (
                  <div key={i} className="eb-row">
                    <span className="eb-cat">{b.cat}</span>
                    <div className="eb-track">
                      <div className="eb-fill" style={{width: `${Math.round((b.n / 11) * 100)}%`}}/>
                    </div>
                    <span className="eb-n">{b.n}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

window.MySpace = MySpace;
