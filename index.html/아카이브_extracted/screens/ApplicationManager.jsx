/* Application Manager — fit-to-viewport with 2 question cards */
const ApplicationManager = ({ onNav }) => (
  <div>
    <Topbar crumbs={['My Space', '지원관리', '삼성전자 DX 글로벌마케팅']}/>
    <div className="fit-page">

      <div style={{display: 'flex', alignItems: 'center', gap: 12, flexShrink: 0}}>
        <button className="btn sm" onClick={() => onNav && onNav('masterResume')}>
          <Icon name="chevron-left" size={12}/> 뒤로가기
        </button>
        <div style={{flex: 1}}>
          <div className="eyebrow" style={{marginBottom: 2, color: 'var(--primary-hover)'}}>지원관리</div>
          <h1 className="page-title" style={{margin: 0, fontSize: 20}}>삼성전자 DX 글로벌마케팅</h1>
        </div>
        <div style={{display: 'flex', gap: 6}}>
          <button className="btn primary sm"><Icon name="sparkle" size={12}/> AI 수정</button>
          <button className="btn sm">JD 보러가기 <Icon name="arrow-up-right" size={12}/></button>
        </div>
      </div>

      <div className="fit-scroll" style={{display: 'flex', flexDirection: 'column', gap: 12}}>

        <div className="card" style={{padding: '14px 18px'}}>
          <div className="card-header" style={{marginBottom: 12}}>
            <div>
              <div className="eyebrow" style={{marginBottom: 3}}>문항 1</div>
              <h3 className="card-title" style={{fontSize: 15}}>지원 동기 및 포부</h3>
              <div className="card-sub" style={{fontSize: 12}}>최대 1,000자 · 현재 432자</div>
            </div>
            <span className="tag mint">AI 피드백 3건</span>
          </div>
          <div className="am-content" style={{fontSize: 13, lineHeight: 1.8}}>
            <p>
              저는 데이터 기반 의사결정과 브랜드 스토리텔링을 결합한 마케팅 전략이 시장에서 가장 강력한 차별화 도구라고 믿습니다. 삼성전자 DX부문 글로벌 마케팅팀은 기술과 감성, 데이터와 창의성이 공존하는 곳으로, 제가 추구하는 마케팅 철학과 가장 잘 맞닿아 있습니다.
            </p>
            <p>
              잠바주스 산학협력 프로젝트에서 고객 POS 데이터를 분석해 타겟 상권 기반 캠페인을 설계, 결제 전환율 15% 개선을 이끌었습니다. 이 경험을 통해 데이터에서 인사이트를 도출하고 이를 실행 가능한 전략으로 전환하는 역량을 키웠습니다.
            </p>
          </div>
        </div>

        <div className="card" style={{padding: '14px 18px'}}>
          <div className="card-header" style={{marginBottom: 12}}>
            <div>
              <div className="eyebrow" style={{marginBottom: 3}}>문항 2</div>
              <h3 className="card-title" style={{fontSize: 15}}>직무 역량 및 경험</h3>
              <div className="card-sub" style={{fontSize: 12}}>최대 800자 · 현재 218자</div>
            </div>
            <span className="tag" style={{background: 'var(--line-2)', color: 'var(--t-3)'}}>작성 중</span>
          </div>
          <div className="am-content" style={{fontSize: 13, lineHeight: 1.8}}>
            <p>
              GRU 학회 팀장으로 12명을 이끌며 분기 KPI 3건을 달성한 경험은 마케팅 프로젝트 리더십의 원형이 되었습니다. 명확한 목표 설정과 역할 분배, 피드백 루틴 운영을 통해 팀이 자기주도적으로 성과를 만들어가는 구조를 설계했습니다.
            </p>
            <p>
              데이터 분석 공모전에서는 Python 텍스트 마이닝으로 소비자 리뷰 5만 건을 분석, 우수상을 수상했습니다…
            </p>
          </div>
          <div style={{marginTop: 12, display: 'flex', gap: 6}}>
            <button className="btn sm"><Icon name="sparkle" size={11}/> AI 이어쓰기</button>
            <button className="btn sm"><Icon name="edit" size={11}/> 직접 편집</button>
          </div>
        </div>

      </div>
    </div>
  </div>
);

window.ApplicationManager = ApplicationManager;
