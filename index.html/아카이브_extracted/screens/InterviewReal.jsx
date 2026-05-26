/* InterviewReal — 2-pane realtime AI interview + result report */

const InterviewReal = ({ onNav }) => {
  const scores = [
    { label: '논리성',     val: 78 },
    { label: '직무 이해도', val: 65 },
    { label: '전달력',     val: 82 },
    { label: '기업 핏',    val: 71 },
  ];

  const questions = [
    { n: 1, text: '자기소개',          done: true },
    { n: 2, text: '지원 동기',          done: true },
    { n: 3, text: '산업 동향·기획 방향', current: true },
    { n: 4, text: '직무 역량 경험',     done: false },
    { n: 5, text: '인성',               done: false },
  ];

  return (
    <div className="ivr-shell">

      {/* ── Main: chat + input ─────────────────────────────── */}
      <div className="ivr-main">

        <div className="ivr-topbar">
          <span className="ivr-tb-title">AI 모의 면접</span>
          <span className="ivr-tb-sep">|</span>
          <span className="ivr-tb-tag">카카오 · 서비스 기획</span>
          <div style={{flex: 1}}/>
          <span className="ivr-tb-time">18:42</span>
          <span className="ivr-tb-q">Q 3 / 5</span>
        </div>

        <div className="ivr-chat">

          {/* AI Question */}
          <div>
            <div className="ivr-sender">
              <div className="ivr-sender-dot" style={{background: 'var(--t-3)'}}/>
              AI 면접관
              <span className="tag" style={{fontSize: 10, marginLeft: 6}}>산업 동향</span>
            </div>
            <div className="ivr-bubble ivr-bubble--ai">
              카카오가 최근 AI 기반 서비스 고도화에 집중하고 있는데, 서비스 기획자 관점에서 어떤 방향으로 사용자 경험을 개선할 수 있다고 생각하시나요?
            </div>
          </div>

          {/* My answer */}
          <div style={{display: 'flex', flexDirection: 'column', alignItems: 'flex-end'}}>
            <div className="ivr-sender">
              <div className="ivr-sender-dot" style={{background: 'var(--primary)'}}/>
              내 답변
            </div>
            <div className="ivr-bubble ivr-bubble--me">
              사용자 데이터 기반의 개인화 추천과 대화형 UI를 접목해, 기존의 탭 구조 탐색 방식을 줄이고 의도를 먼저 파악하는 방향으로 개선할 수 있을 것 같습니다. 특히 카카오톡 채널처럼 이미 익숙한 채팅 인터페이스를 활용한다면 진입장벽도 낮출 수 있다고 생각합니다.
            </div>
          </div>

          {/* Follow-up */}
          <div>
            <div className="ivr-sender">
              <div className="ivr-sender-dot" style={{background: 'var(--primary-hover)'}}/>
              꼬리 질문
            </div>
            <div className="ivr-bubble ivr-bubble--followup">
              말씀하신 대화형 UI 도입 시 발생할 수 있는 사용자 이탈 리스크는 어떻게 관리하실 계획인가요? 구체적인 검증 방법도 함께 이야기해 주세요.
            </div>
          </div>

          {/* Hint */}
          <div style={{display: 'flex', alignItems: 'center', gap: 10, background: 'var(--primary-06)', border: '1px solid var(--primary-border)', padding: '12px 16px', borderRadius: 'var(--r-1)', fontSize: 13, color: 'var(--t-1)', lineHeight: 1.55, letterSpacing: '-0.005em'}}>
            <Icon name="info" size={14} style={{color: 'var(--primary-hover)', flexShrink: 0}}/>
            <span>자소서에서 언급한 <b style={{color: 'var(--primary-hover)', fontWeight: 700}}>‘A/B 테스트 경험’</b>을 이 답변에 연결해보세요.</span>
          </div>

        </div>

        {/* Input */}
        <div className="ivr-input-area">
          <div className="ivr-input-chips">
            <button className="ivr-chip">핵심 키워드 힌트</button>
            <button className="ivr-chip">내 자소서 참고</button>
            <button className="ivr-chip">질문 다시 받기</button>
          </div>
          <div className="ivr-input-row">
            <textarea className="ivr-textarea" placeholder="답변을 입력하세요. AI가 실시간으로 분석하며 꼬리 질문을 생성합니다…"/>
            <button className="btn primary" style={{padding: '0 20px', alignSelf: 'stretch', borderRadius: 'var(--r-1)', whiteSpace: 'nowrap'}}>
              답변 제출
            </button>
          </div>
        </div>

      </div>

      {/* ── Eval panel ───────────────────────────────────── */}
      <div className="ivr-eval">

        <div>
          <div className="ivr-eval-title">실시간 평가</div>
          <div className="ivr-score-list">
            {scores.map((s) => (
              <div key={s.label} className="ivr-score-row">
                <span className="ivr-score-label">{s.label}</span>
                <span className="ivr-score-val">{s.val}</span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="ivr-eval-title">합격자 인사이트</div>
          <div className="ivr-insight-list">
            <div className="ivr-insight-item">이 직무 합격자들은 수치 기반 성과를 강조했습니다.</div>
            <div className="ivr-insight-item">카카오는 사용자 중심 사고를 중점 평가합니다.</div>
          </div>
        </div>

        <div>
          <div className="ivr-eval-title">질문 목록</div>
          <div className="ivr-q-list">
            {questions.map((q) => (
              <div key={q.n} className={`ivr-q-item ${q.current ? 'current' : ''} ${q.done ? 'done' : ''}`}>
                <div className={`ivr-q-num ${q.current ? 'current' : ''} ${q.done ? 'done' : ''}`}>
                  {q.done ? <Icon name="check" size={10} strokeWidth={3}/> : q.n}
                </div>
                <span>{q.text}</span>
              </div>
            ))}
          </div>
        </div>

        <button
          className="btn primary"
          style={{width: '100%', justifyContent: 'center', marginTop: 'auto'}}
          onClick={() => onNav && onNav('interviewResult')}
        >
          면접 종료 · 결과 보기 <Icon name="arrow-up-right" size={13}/>
        </button>

      </div>
    </div>
  );
};

window.InterviewReal = InterviewReal;

/* ────────────────────────────────────────────────────────────
   AI 면접 결과 리포트
   ──────────────────────────────────────────────────────────── */
const InterviewResult = ({ onNav }) => {

  const scores = [
    { label: '논리성',     val: 82 },
    { label: '전달력',     val: 80 },
    { label: '기업 핏',    val: 72 },
    { label: '직무 이해도', val: 63 },
    { label: '인성',       val: 78 },
  ];

  const feedback = [
    '구조화된 답변이 돋보였습니다. 두괄식으로 결론을 먼저 제시하는 방식이 면접관 입장에서 이해하기 쉬웠습니다.',
    '카카오의 채팅 인터페이스 강점과 연결한 답변이 기업 이해도를 잘 보여줬습니다.',
    '꼬리 질문에서 구체적인 KPI·수치 근거가 부족했습니다. 이전 경험의 정량적 성과를 연결해보세요.',
    '리스크 관리 방안이 다소 추상적이었습니다. A/B 테스트 경험을 자소서에서 언급했는데 답변에 활용했다면 더 좋았을 것 같습니다.',
  ];

  const qReviews = [
    { n: 'Q1', cat: '자기소개',          score: 85,
      summary: '1분 자기소개에서 핵심 강점을 명확히 전달했습니다.',
      detail: '기획자로서의 사용자 중심 사고를 강조한 부분이 카카오 인재상과 잘 맞았습니다.',
      hasPattern: false },
    { n: 'Q2', cat: '지원 동기',          score: 70,
      summary: '지원 동기가 다소 일반적으로 느껴졌습니다.',
      detail: '카카오의 최근 AI 서비스 전략이나 구체적인 제품 경험을 연결했다면 더 차별화된 답변이 됐을 것입니다.',
      hasPattern: true,
      pattern: '“카카오맵 리뷰 기능을 사용하다가 정보 신뢰도 문제를 직접 경험했고, 이 문제를 서비스 기획으로 풀고 싶어 지원했습니다. 특히 카카오의 AI 검색 고도화 방향이…”' },
    { n: 'Q3', cat: '산업 동향 · 꼬리 질문', score: 68,
      summary: '방향성은 좋으나 꼬리 질문에서 구체성이 떨어졌습니다.',
      detail: '리스크 관리 방안으로 A/B 테스트를 언급했다면, 이전 프로젝트에서 어떤 지표를 기준으로 성공을 판단했는지까지 이어갔다면 완성도가 높아졌을 것입니다.',
      hasPattern: false },
  ];

  const avgScore = Math.round(scores.reduce((a, b) => a + b.val, 0) / scores.length);

  return (
    <div style={{background: 'var(--bg)', height: '100vh', display: 'flex', flexDirection: 'column', overflow: 'hidden'}}>

      {/* Top bar */}
      <div style={{
        height: 52, background: 'var(--surface)', borderBottom: '1px solid var(--line)',
        display: 'flex', alignItems: 'center', padding: '0 24px', gap: 14,
        flexShrink: 0,
      }}>
        <span style={{fontSize: 14, fontWeight: 700, color: 'var(--ink)', letterSpacing: '-0.01em'}}>면접 결과 리포트</span>
        <span style={{color: 'var(--t-4)'}}>|</span>
        <span style={{fontSize: 12.5, color: 'var(--t-2)'}}>카카오 · 서비스 기획</span>
        <div style={{flex: 1}}/>
        <span className="tag mint-solid">면접 완료</span>
      </div>

      <div style={{flex: 1, minHeight: 0, overflowY: 'auto'}}>
      <div style={{maxWidth: 960, margin: '0 auto', padding: '18px 24px 24px', display: 'flex', flexDirection: 'column', gap: 12}}>

        {/* Hero score */}
        <div className="card" style={{
          display: 'flex', alignItems: 'center', gap: 24, padding: '18px 22px',
          background: 'linear-gradient(135deg, var(--primary-06) 0%, var(--surface) 60%)',
          borderColor: 'var(--primary-border)',
        }}>
          <div style={{flexShrink: 0, position: 'relative', width: 88, height: 88}}>
            <svg width={88} height={88} viewBox="0 0 88 88">
              <circle cx={44} cy={44} r={36} fill="none" stroke="var(--line-2)" strokeWidth={7}/>
              <circle cx={44} cy={44} r={36} fill="none" stroke="var(--primary)" strokeWidth={7}
                strokeDasharray={`${2*Math.PI*36*(avgScore/100)} ${2*Math.PI*36}`}
                strokeLinecap="round" transform="rotate(-90 44 44)"/>
            </svg>
            <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
              <div style={{fontSize: 26, fontWeight: 800, color: 'var(--primary-hover)', letterSpacing: '-0.03em', lineHeight: 1, fontVariantNumeric: 'tabular-nums'}}>{avgScore}</div>
              <div style={{fontSize: 10, color: 'var(--t-3)', fontWeight: 600, marginTop: 3, letterSpacing: '0.04em'}}>/100</div>
            </div>
          </div>
          <div style={{flex: 1, minWidth: 0}}>
            <div className="eyebrow" style={{marginBottom: 6, color: 'var(--primary-hover)'}}>종합 결과</div>
            <div style={{fontSize: 18, fontWeight: 700, color: 'var(--ink)', marginBottom: 6, letterSpacing: '-0.02em', lineHeight: 1.35}}>
              전반적으로 준비가 잘 된 답변이에요
            </div>
            <div style={{fontSize: 13, color: 'var(--t-2)', lineHeight: 1.65, marginBottom: 10}}>
              논리 구조와 전달력은 우수하나, 직무 이해도와 수치 기반 근거를 보완하면 합격 가능성이 높아집니다.
            </div>
            <div style={{display: 'flex', gap: 5, flexWrap: 'wrap'}}>
              <span className="tag mint">논리성 강점</span>
              <span className="tag">수치 근거 보완 필요</span>
              <span className="tag">합격자 상위 30%</span>
            </div>
          </div>
        </div>

        {/* 2-col: score + feedback */}
        <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12}}>

          <div className="card" style={{padding: '14px 16px'}}>
            <div className="card-header" style={{marginBottom: 10}}>
              <div>
                <h3 className="card-title" style={{fontSize: 14.5}}>평가 항목별 점수</h3>
                <div className="card-sub" style={{fontSize: 11.5}}>5개 항목 · 100점 만점</div>
              </div>
            </div>
            <div>
              {scores.map((s, i) => (
                <div key={i} style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 0', borderBottom: i < scores.length - 1 ? '1px solid var(--line-2)' : 'none'}}>
                  <span style={{fontSize: 12.5, color: 'var(--t-2)', fontWeight: 500}}>{s.label}</span>
                  <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
                    <div style={{width: 100, height: 5, background: 'var(--line-2)', borderRadius: 3, overflow: 'hidden'}}>
                      <div style={{width: `${s.val}%`, height: '100%', background: s.val >= 80 ? 'var(--primary)' : s.val >= 70 ? 'var(--primary-border)' : 'var(--t-4)', borderRadius: 3}}/>
                    </div>
                    <span style={{fontSize: 13.5, fontWeight: 700, color: 'var(--ink)', width: 24, textAlign: 'right', fontVariantNumeric: 'tabular-nums'}}>{s.val}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card" style={{padding: '14px 16px'}}>
            <div className="card-header" style={{marginBottom: 10}}>
              <div>
                <h3 className="card-title" style={{fontSize: 14.5}}>종합 피드백</h3>
                <div className="card-sub" style={{fontSize: 11.5}}>AI가 정리한 4가지 포인트</div>
              </div>
            </div>
            <div style={{display: 'flex', flexDirection: 'column', gap: 9}}>
              {feedback.map((f, i) => (
                <div key={i} style={{display: 'flex', alignItems: 'flex-start', gap: 8, fontSize: 12.5, color: 'var(--t-1)', lineHeight: 1.6}}>
                  <span style={{width: 18, height: 18, borderRadius: '50%', background: 'var(--primary-12)', color: 'var(--primary-hover)', fontSize: 10.5, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 2}}>{i + 1}</span>
                  <span>{f}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Question detail review */}
        <div className="card" style={{padding: '14px 16px'}}>
          <div className="card-header" style={{marginBottom: 10}}>
            <div>
              <h3 className="card-title" style={{fontSize: 14.5}}>질문별 상세 리뷰</h3>
              <div className="card-sub" style={{fontSize: 11.5}}>합격자 답변 패턴과 함께 보기</div>
            </div>
          </div>
          <div>
            {qReviews.map((q, i) => (
              <div key={i} style={{borderBottom: i < qReviews.length - 1 ? '1px solid var(--line-2)' : 'none', paddingBottom: i < qReviews.length - 1 ? 14 : 0, marginBottom: i < qReviews.length - 1 ? 14 : 0}}>
                <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8}}>
                  <div style={{display: 'flex', alignItems: 'center', gap: 8}}>
                    <span className="tag mint" style={{fontWeight: 700, fontSize: 10.5}}>{q.n}</span>
                    <span style={{fontSize: 12, color: 'var(--t-3)', fontWeight: 500}}>{q.cat}</span>
                  </div>
                  <span style={{fontSize: 13.5, fontWeight: 700, color: q.score >= 80 ? 'var(--primary-hover)' : 'var(--ink)', fontVariantNumeric: 'tabular-nums'}}>{q.score}점</span>
                </div>
                <div style={{fontSize: 13.5, fontWeight: 700, color: 'var(--ink)', marginBottom: 5, letterSpacing: '-0.01em'}}>{q.summary}</div>
                <div style={{fontSize: 12.5, color: 'var(--t-2)', lineHeight: 1.65, marginBottom: q.hasPattern ? 10 : 0}}>{q.detail}</div>
                {q.hasPattern && (
                  <div style={{background: 'var(--primary-06)', border: '1px solid var(--primary-border)', borderRadius: 'var(--r-1)', padding: '10px 14px'}}>
                    <div className="eyebrow" style={{color: 'var(--primary-hover)', marginBottom: 6}}>합격자 답변 패턴</div>
                    <div style={{fontSize: 12, color: 'var(--t-1)', lineHeight: 1.65, fontStyle: 'italic'}}>{q.pattern}</div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <button
          className="btn primary"
          style={{width: '100%', justifyContent: 'center', padding: '12px', fontSize: 13.5, fontWeight: 700, borderRadius: 'var(--r-2)'}}
          onClick={() => onNav && onNav('myspace')}
        >
          홈으로 돌아가기 <Icon name="arrow-up-right" size={13}/>
        </button>

      </div>
      </div>
    </div>
  );
};

window.InterviewResult = InterviewResult;
