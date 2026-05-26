/* Experience Curation — 3 selected experiences (fit-to-viewport) */
const ExperienceCuration = ({ onNav }) => {
  const items = [
    { title: '잠바주스 산학협력 프로젝트',
      desc: '타겟 상권 분석을 기반으로 실무에 즉각 적용 가능한 수준의 브랜드 마케팅 전략을 기획하여, 결제 전환율 15% 개선을 달성한 경험입니다. F&B 마케터 직무 적합도 1순위로 선정되었습니다.',
      tags: ['마케팅 기획', 'F&B', '+15%'] },
    { title: '데이터 분석 공모전 우수상',
      desc: 'Python과 텍스트 마이닝을 활용해 소비자 리뷰 데이터에서 비즈니스 인사이트를 도출한 경험입니다. 데이터 기반 캠페인 설계 역량을 실증적으로 보여줍니다.',
      tags: ['Python', '텍스트 마이닝', '우수상'] },
    { title: 'GRU 학회 팀장 · KPI 3건 달성',
      desc: '12명 팀을 이끌며 분기 KPI 3개를 달성한 경험입니다. 협업 프로세스 설계와 성과 관리 역량이 브랜드 마케터의 프로젝트 운영 직무와 연결됩니다.',
      tags: ['리더십', '팀장', 'KPI'] },
  ];

  return (
    <div>
      <Topbar crumbs={['Step 1', '경험정리', '경험 큐레이션']}/>
      <div className="fit-page">

        <div className="page-head">
          <div>
            <div className="eyebrow" style={{marginBottom: 4, color: 'var(--primary-hover)'}}>STEP 1 · 경험정리</div>
            <h1 className="page-title">정주아님 핏 직무 기반 경험 큐레이션</h1>
            <div className="page-sub" style={{marginTop: 3, fontSize: 12.5}}>
              브랜드 마케팅 직무 적합도 기반으로 AI가 선별한 경험입니다.
            </div>
          </div>
          <div style={{display:'flex', gap: 6}}>
            <button className="btn sm" onClick={() => onNav('experience')}>
              <Icon name="chevron-left" size={11}/> 경험정리
            </button>
            <button className="btn primary sm" onClick={() => onNav('experienceProfile')}>
              커리어 프로필 보기 <Icon name="arrow-right" size={12}/>
            </button>
          </div>
        </div>

        <div className="fit-scroll">
          <div className="card" style={{padding: '14px 18px'}}>
            <div className="card-header" style={{marginBottom: 10}}>
              <div>
                <h3 className="card-title">경험 큐레이션</h3>
                <div className="card-sub">브랜드 마케터 직무 기준 · 상위 3건 선별</div>
              </div>
              <span className="tag mint">3건 선별</span>
            </div>
            <div className="curation-list">
              {items.map((item, i) => (
                <div key={i} className="curation-item" style={{padding: '14px 0'}}>
                  <div className="ci-num">{i + 1}</div>
                  <div className="ci-body">
                    <div className="ci-title">{item.title}</div>
                    <div className="ci-desc">{item.desc}</div>
                    <div style={{display:'flex', gap: 4, marginTop: 8, flexWrap:'wrap'}}>
                      {item.tags.map((t, j) => (
                        <span key={j} className="tag" style={{fontSize: 10.5}}>{t}</span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="fit-actions" style={{display: 'flex', justifyContent: 'center', gap: 10}}>
          <button className="btn outline" style={{padding: '8px 22px'}}>경험 추가하기</button>
          <button className="btn outline" style={{padding: '8px 22px'}} onClick={() => onNav('experienceProfile')}>경험 정리하기</button>
        </div>

      </div>
    </div>
  );
};

window.ExperienceCuration = ExperienceCuration;
