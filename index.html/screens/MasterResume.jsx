/* MasterResume — fit-to-viewport tabs + list */
const MasterResume = ({ onNav }) => {
  const [tab, setTab] = React.useState('master');

  const masters = [
    { id: 1, title: '마케팅 직무 마스터자소서', sub: '브랜드 마케터 · F&B / 소비재',
      tags: ['마케팅 기획', '데이터 분석', 'F&B'], updated: '2026.05.20', linked: 4,
      preview: 'F&B 브랜드 마케팅과 데이터 기반 기획 역량을 바탕으로 소비자 인사이트를 발굴하고 실행 가능한 전략으로 연결하는 마케터를 지향합니다. 대학 4년간 공모전 수상, 잠바주스 산학협력 프로젝트, GRU 학회 팀장 활동을 통해 기획·분석·리더십 역량을 고루 갖추었습니다.' },
    { id: 2, title: '디자인 직무 마스터자소서', sub: 'UX/UI 디자이너 · IT 서비스',
      tags: ['UX 리서치', 'Figma', '사용자 경험'], updated: '2026.04.12', linked: 2,
      preview: '사용자 경험 중심의 UX/UI 디자이너로서, Figma를 활용한 프로토타이핑과 사용자 인터뷰를 통해 데이터 기반 디자인 의사결정을 실천해왔습니다. 50명 대상 인터뷰를 설계·진행하고 UI 개선안 3건을 제안한 경험이 있습니다.' },
  ];

  const resumes = [
    { title: '삼성전자 DX 글로벌마케팅', date: '2026.05.22', status: '작성 중' },
    { title: 'CJ제일제당 마케팅 기획',    date: '2026.05.18', status: '완료' },
  ];

  const jds = [
    { co: '삼성전자',   title: 'DX부문 글로벌 마케팅', deadline: '2026.06.01', match: '91%' },
    { co: 'CJ제일제당', title: '마케팅 기획 직무',     deadline: '2026.05.30', match: '84%' },
  ];

  return (
    <div>
      <Topbar crumbs={['My Space', '지원관리', '마스터 자소서']}/>
      <div className="fit-page">

        <div className="page-head">
          <div>
            <h1 className="page-title">지원관리</h1>
            <div className="page-sub" style={{marginTop: 3, fontSize: 12.5}}>
              마스터 자소서, 작성 중인 자소서, 관심 JD를 한 곳에서 관리합니다.
            </div>
          </div>
          <button className="btn primary sm"><Icon name="plus" size={12}/> 새 자소서 작성</button>
        </div>

        <div className="mr-tabs" style={{marginBottom: 0, flexShrink: 0}}>
          {[['master', '마스터자소서'], ['resume', '자소서'], ['jd', 'JD']].map(([key, label]) => (
            <button key={key} className={`mr-tab ${tab === key ? 'active' : ''}`} onClick={() => setTab(key)} style={{padding: '10px 18px'}}>
              {label}
            </button>
          ))}
        </div>

        <div className="fit-scroll">
          {tab === 'master' && (
            <div className="mr-list" style={{gap: 10}}>
              {masters.map(m => (
                <div key={m.id} className="mr-card" onClick={() => onNav('applicationManager')} style={{padding: '14px 18px'}}>
                  <div className="mr-card-body">
                    <div className="mr-card-title" style={{fontSize: 15}}>{m.title}</div>
                    <div className="mr-card-sub" style={{fontSize: 12.5}}>{m.sub}</div>
                    <div style={{display: 'flex', gap: 4, marginTop: 8, flexWrap: 'wrap'}}>
                      {m.tags.map((t, i) => <span key={i} className="tag" style={{fontSize: 10.5}}>{t}</span>)}
                    </div>
                    <div className="mr-card-preview" style={{fontSize: 12.5, marginTop: 10, paddingTop: 10, WebkitLineClamp: 2}}>{m.preview}</div>
                    <div style={{marginTop: 8, fontSize: 11.5, color: 'var(--t-4)'}}>
                      마지막 수정 {m.updated} · {m.linked}개 자소서 연결됨
                    </div>
                  </div>
                  <div className="mr-card-arrow"><Icon name="chevron-right" size={16}/></div>
                </div>
              ))}
            </div>
          )}

          {tab === 'resume' && (
            <div className="mr-list" style={{gap: 10}}>
              {resumes.map((r, i) => (
                <div key={i} className="mr-card" onClick={() => onNav('applicationManager')} style={{padding: '14px 18px'}}>
                  <div className="mr-card-body">
                    <div className="mr-card-title" style={{fontSize: 15}}>{r.title}</div>
                    <div style={{marginTop: 4, fontSize: 11.5, color: 'var(--t-4)'}}>최종 수정 {r.date}</div>
                  </div>
                  <div className="mr-card-arrow">
                    <span className={`tag ${r.status === '완료' ? 'mint' : ''}`}>{r.status}</span>
                    <Icon name="chevron-right" size={16}/>
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === 'jd' && (
            <div className="mr-list" style={{gap: 10}}>
              {jds.map((j, i) => (
                <div key={i} className="mr-card" style={{padding: '14px 18px'}}>
                  <div className="mr-card-body">
                    <div className="eyebrow" style={{color: 'var(--primary-hover)', marginBottom: 4}}>{j.co}</div>
                    <div className="mr-card-title" style={{fontSize: 15}}>{j.title}</div>
                    <div style={{marginTop: 4, fontSize: 11.5, color: 'var(--t-4)'}}>
                      마감 {j.deadline} · AI 적합도 <b style={{color: 'var(--primary-hover)', fontWeight: 700}}>{j.match}</b>
                    </div>
                  </div>
                  <div className="mr-card-arrow"><Icon name="chevron-right" size={16}/></div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

window.MasterResume = MasterResume;
