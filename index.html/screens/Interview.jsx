/* Interview (Step 4) — fit-to-viewport practice screen */
const Interview = ({ onNav }) => {
  const [seconds, setSeconds] = React.useState(90);
  const TOTAL = 120;

  React.useEffect(() => {
    if (seconds <= 0) return;
    const t = setInterval(() => setSeconds(s => Math.max(0, s - 1)), 1000);
    return () => clearInterval(t);
  }, [seconds]);

  const size = 160;
  const stroke = 9;
  const r = (size - stroke) / 2;
  const C = 2 * Math.PI * r;
  const progress = seconds / TOTAL;
  const dash = C * progress;

  return (
    <div>
      <Topbar crumbs={['Step 4', '모의면접']}/>
      <div className="fit-page" style={{padding: '14px 22px 18px'}}>

        {/* Question */}
        <div style={{textAlign: 'center', padding: '8px 0 14px', borderBottom: '1px solid var(--line)', flexShrink: 0}}>
          <div className="q-tag-top" style={{padding: '4px 10px', fontSize: 11, marginBottom: 10}}>공통질문 Q3 / Q3</div>
          <div className="q-text" style={{fontSize: 16, margin: '0 auto', lineHeight: 1.5}}>
            공모전에서 백엔드 개발자, 디자이너와 협업을 통해 좋은 결과를 만들어낼 수 있다고 했는데, 협업 과정에서 어려운 점은 없었나요?
          </div>
          <div style={{marginTop: 10, display: 'flex', justifyContent: 'center', gap: 18, fontSize: 11.5, color: 'var(--t-3)', fontWeight: 500, flexWrap: 'wrap'}}>
            <span style={{display: 'inline-flex', alignItems: 'center', gap: 5, whiteSpace: 'nowrap'}}>
              <span style={{width: 6, height: 6, borderRadius: '50%', background: 'var(--primary)'}}/>마이크 정상
            </span>
            <span style={{display: 'inline-flex', alignItems: 'center', gap: 5, whiteSpace: 'nowrap'}}>
              <span style={{width: 6, height: 6, borderRadius: '50%', background: 'var(--primary)'}}/>카메라 정상
            </span>
            <span style={{display: 'inline-flex', alignItems: 'center', gap: 5, whiteSpace: 'nowrap'}}>
              <span style={{width: 6, height: 6, borderRadius: '50%', background: 'var(--t-4)'}}/>조명 보통
            </span>
          </div>
        </div>

        {/* Video + timer */}
        <div className="iv-grid iv-grid--equal" style={{flex: 1, minHeight: 0, gap: 14, marginBottom: 0}}>
          <div className="video-card" style={{aspectRatio: 'auto'}}>
            <div className="rec-badge"><span className="pulse"/> REC</div>
            <div className="preview-area">
              <div className="silhouette"/>
            </div>
            <div className="video-overlay-bottom">
              <span>FaceTime HD 카메라 · 정상</span>
              <div className="audio-bars">
                <span/><span/><span/><span/><span/>
              </div>
            </div>
          </div>

          <div className="timer-card" style={{padding: 18}}>
            <div className="timer-ring-wrap" style={{width: size, height: size}}>
              <svg width={size} height={size} style={{transform: 'rotate(-90deg)'}}>
                <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="var(--line-2)" strokeWidth={stroke}/>
                <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="var(--primary)" strokeWidth={stroke}
                  strokeLinecap="round" strokeDasharray={`${dash} ${C}`}/>
              </svg>
              <div className="timer-num">
                <div className="n" style={{fontSize: 50}}>{seconds}</div>
                <div className="lab" style={{fontSize: 10, marginTop: 6}}>SECONDS</div>
              </div>
            </div>
            <div className="timer-hint" style={{marginTop: 14, fontSize: 12}}>
              <b>차분히, 핵심부터 답변해 보세요.</b><br/>
              30초 이하가 되면 알림이 표시됩니다.
            </div>
          </div>
        </div>

        {/* Q progress */}
        <div className="card" style={{padding: '12px 14px', flexShrink: 0}}>
          <div className="card-header" style={{marginBottom: 8}}>
            <div>
              <h3 className="card-title" style={{fontSize: 13.5}}>전체 질문 진행 현황</h3>
            </div>
            <span className="tag mint" style={{fontSize: 10.5}}>2 / 3 완료</span>
          </div>
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8}}>
            {[
              { n: 'Q1', t: '본인의 강점 한 가지를 사례와 함께 말씀해 주세요.', state: 'done' },
              { n: 'Q2', t: '입사 후 가장 먼저 시도해보고 싶은 것은 무엇인가요?', state: 'done' },
              { n: 'Q3', t: '협업 과정에서 어려운 점은 없었나요?', state: 'current' },
            ].map((q, i) => (
              <div key={i} style={{
                border: `1px solid ${q.state === 'current' ? 'var(--primary-border)' : 'var(--line)'}`,
                background: q.state === 'current' ? 'var(--primary-06)' : 'var(--surface)',
                borderRadius: 'var(--r-1)', padding: '8px 10px',
              }}>
                <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4}}>
                  <span style={{fontSize: 10.5, fontWeight: 700, color: 'var(--t-3)', letterSpacing: '0.06em'}}>{q.n}</span>
                  {q.state === 'done' && (
                    <span style={{display: 'inline-flex', alignItems: 'center', gap: 3, fontSize: 10.5, color: 'var(--t-2)', fontWeight: 600}}>
                      <Icon name="check" size={10} strokeWidth={2.5}/> 완료
                    </span>
                  )}
                  {q.state === 'current' && <span className="tag mint-solid" style={{fontSize: 9.5, padding: '2px 6px'}}>진행 중</span>}
                </div>
                <div style={{fontSize: 11.5, color: q.state === 'current' ? 'var(--ink)' : 'var(--t-2)', lineHeight: 1.45, fontWeight: q.state === 'current' ? 500 : 400}}>{q.t}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{display: 'flex', justifyContent: 'center', gap: 8, flexShrink: 0}}>
          <button className="btn sm" style={{padding: '8px 18px', fontSize: 12.5}}><Icon name="rotate" size={12}/> 재답변</button>
          <button className="btn primary sm" style={{padding: '8px 18px', fontSize: 12.5}} onClick={() => onNav && onNav('interviewReal')}>
            실전 들어가기 <Icon name="arrow-right" size={12}/>
          </button>
        </div>

      </div>
    </div>
  );
};

window.Interview = Interview;
