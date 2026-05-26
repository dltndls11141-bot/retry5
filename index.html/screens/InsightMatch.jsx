/* Insight Match — fit-to-viewport detailed JD matching */
const InsightMatch = ({ onNav }) => {
  const matchedItems = [
    { skill: '고객 인사이트 도출', exp: '잠바주스 산학협력 프로젝트',
      detail: '30명 고객 인터뷰를 통해 기존 타겟(20대 직장인) 대신 "스터디형 30대 1인 고객"이라는 신규 페르소나를 발굴.',
      tags: ['인터뷰', '페르소나'] },
    { skill: '데이터 기반 캠페인 설계', exp: '데이터 분석 공모전 · 잠바주스 산학',
      detail: '텍스트 마이닝으로 페인포인트를 도출, "1인용 좌석 × 카페인 부스터 세트" 캠페인을 설계해 4월 결제 전환율 15% 개선.',
      tags: ['텍스트 마이닝', 'Python', '+15%'] },
    { skill: 'F&B 브랜드 기획', exp: '잠바주스 산학협력 프로젝트',
      detail: '8개 매장 직접 방문 조사를 바탕으로 브랜드 리포지셔닝 방향 제안 및 실행 로드맵 수립.',
      tags: ['현장 리서치', '전략 기획'] },
    { skill: '리더십 · 프로젝트 관리', exp: 'GRU 학회 팀장 활동',
      detail: '12명 팀을 이끌며 분기 KPI 3개 달성. 협업 프로세스 설계 및 성과 관리 경험 보유.',
      tags: ['팀장', 'KPI 달성'] },
  ];

  const weakItems = [
    { skill: '글로벌 커뮤니케이션', detail: '영어 비즈니스 소통 역량이 요구됩니다. 학습 3개월차로, Step 4에서 영어 답변 코칭 출제.' },
    { skill: '시각적 콘텐츠 구현', detail: 'Figma, Photoshop 등 디자인 툴 활용 역량이 필요합니다. DBpia 추천 학습 코스 4건 확인.' },
  ];

  return (
    <div>
      <Topbar crumbs={['Step 2', '직무/산업 분석', '매칭 진단']}/>
      <div className="fit-page">

        <div className="page-head">
          <div>
            <button className="btn sm" style={{marginBottom: 8}} onClick={() => onNav('insight')}>
              <Icon name="chevron-left" size={11}/> 직무/산업 분석으로
            </button>
            <h1 className="page-title">잠바주스 · 브랜드 마케터 매칭 결과</h1>
            <div className="page-sub" style={{marginTop: 3, fontSize: 12.5}}>정주아님 경험 11건 분석 기반 · 분석일 2026.05.21</div>
          </div>
          <button className="btn primary sm" onClick={() => onNav('resume')}>
            Step 3 자소서 작성 <Icon name="arrow-right" size={12}/>
          </button>
        </div>

        <div className="fit-scroll" style={{display: 'flex', flexDirection: 'column', gap: 12}}>

          <div className="card" style={{padding: '14px 18px'}}>
            <div className="card-header" style={{marginBottom: 10}}>
              <div>
                <h3 className="card-title" style={{fontSize: 14.5}}>매칭된 역량</h3>
                <div className="card-sub" style={{fontSize: 11.5}}>JD 요구 역량과 경험이 연결된 항목</div>
              </div>
              <span className="tag mint">4개 매칭</span>
            </div>
            <div>
              {matchedItems.map((item, i) => (
                <div key={i} className="match-row" style={{padding: '10px 0', gap: 10}}>
                  <div className="match-check" style={{width: 22, height: 22}}>
                    <Icon name="check" size={11} strokeWidth={2.5}/>
                  </div>
                  <div className="match-content">
                    <div className="match-skill" style={{fontSize: 13}}>{item.skill}</div>
                    <div className="match-exp" style={{fontSize: 11}}>{item.exp}</div>
                    <div className="match-detail" style={{fontSize: 12.5}}>{item.detail}</div>
                    <div style={{display: 'flex', gap: 4, marginTop: 6, flexWrap: 'wrap'}}>
                      {item.tags.map((t, j) => <span key={j} className="tag mint" style={{fontSize: 10.5}}>{t}</span>)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card" style={{padding: '14px 18px'}}>
            <div className="card-header" style={{marginBottom: 10}}>
              <div>
                <h3 className="card-title" style={{fontSize: 14.5}}>보완 필요 역량</h3>
                <div className="card-sub" style={{fontSize: 11.5}}>Step 4에서 별도 코칭 문항 출제</div>
              </div>
              <span className="tag">2개</span>
            </div>
            <div>
              {weakItems.map((item, i) => (
                <div key={i} className="match-row" style={{padding: '10px 0', gap: 10}}>
                  <div className="match-check match-check--no" style={{width: 22, height: 22}}>○</div>
                  <div className="match-content">
                    <div className="match-skill match-skill--muted" style={{fontSize: 13}}>{item.skill}</div>
                    <div className="match-detail" style={{fontSize: 12.5}}>{item.detail}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="info-note">
            <Icon name="info" size={13}/>
            <span>보완 역량은 Step 4 모의면접에서 집중 코칭 문항으로 다뤄집니다. 자소서에서는 강점 중심으로 서술하는 것을 권장합니다.</span>
          </div>
        </div>

      </div>
    </div>
  );
};

window.InsightMatch = InsightMatch;
