/* 경험파일 — fit-to-viewport grid + upload modal + detail */

const EXP_DATA = [
  { id: 1, title: '아이디어 해커톤',          type: '공모전', date: '2024.03', location: '온라인', members: 4,  tags: ['아이디어', '기획'] },
  { id: 2, title: '잠바주스 산학협력',        type: '산학',   date: '2024.06', location: '서울',   members: 5,  tags: ['마케팅', 'F&B'] },
  { id: 3, title: 'GRU 학회 팀장',           type: '동아리', date: '2023.09', location: '교내',   members: 12, tags: ['리더십'] },
  { id: 4, title: '데이터 분석 공모전',       type: '공모전', date: '2023.12', location: '온라인', members: 3,  tags: ['Python', '데이터'] },
  { id: 5, title: '교내 마케팅 스터디',       type: '스터디', date: '2023.06', location: '교내',   members: 6,  tags: ['마케팅'] },
  { id: 6, title: '브랜드 기획 공모전',       type: '공모전', date: '2024.09', location: '온라인', members: 4,  tags: ['브랜딩'] },
  { id: 7, title: '소비자행동론 팀프로젝트',  type: '수업',   date: '2023.03', location: '교내',   members: 5,  tags: ['학업'] },
  { id: 8, title: '마케팅 자격증 취득',       type: '자격증', date: '2024.02', location: '—',     members: 1,  tags: ['자격증'] },
];

const ExperienceFileDetail = ({ exp, onBack, onNav }) => (
  <div>
    <Topbar crumbs={['My Space', '경험파일', exp.title]}/>
    <div className="fit-page">

      <div style={{display:'flex', alignItems:'center', gap: 12, flexShrink: 0}}>
        <button className="btn sm" onClick={onBack}>
          <Icon name="chevron-left" size={12}/> 뒤로가기
        </button>
        <h1 className="page-title" style={{margin: 0, fontSize: 20}}>{exp.title}</h1>
        <div style={{marginLeft:'auto'}}>
          <button className="btn sm"><Icon name="edit" size={12}/> 편집</button>
        </div>
      </div>

      <div style={{flex: 1, minHeight: 0, display: 'grid', gridTemplateColumns: '1fr 1fr', gridTemplateRows: '1fr 1fr', gap: 12}}>
        <div className="card" style={{padding: '14px 16px', minHeight: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column'}}>
          <div className="card-header" style={{marginBottom: 10}}>
            <div>
              <h3 className="card-title" style={{fontSize: 14.5}}>경험 정보</h3>
              <div className="card-sub" style={{fontSize: 11.5}}>기본 메타데이터</div>
            </div>
            <span className="tag mint">{exp.type}</span>
          </div>
          <div className="ef-detail-fields" style={{flex: 1}}>
            {[
              { label: '날짜',   value: exp.date },
              { label: '종류',   value: exp.type },
              { label: '장소',   value: exp.location },
              { label: '인원수', value: `${exp.members}명` },
            ].map((f, i) => (
              <div key={i} className="ef-detail-row" style={{padding: '7px 0'}}>
                <div className="ef-detail-label">{f.label}</div>
                <div className="ef-detail-value">{f.value}</div>
              </div>
            ))}
          </div>
          <div style={{padding: 12, background: 'var(--surface-2)', borderRadius: 'var(--r-1)', border: '1px solid var(--line-2)'}}>
            <div className="eyebrow" style={{marginBottom: 6}}>관련 태그</div>
            <div style={{display:'flex', flexWrap:'wrap', gap: 4}}>
              {exp.tags.map((t, i) => <span key={i} className="tag" style={{fontSize: 10.5}}>{t}</span>)}
            </div>
          </div>
        </div>

        <div className="card" style={{padding: '14px 16px', minHeight: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column'}}>
          <div className="card-header" style={{marginBottom: 10}}>
            <div>
              <h3 className="card-title" style={{fontSize: 14.5}}>첨부 파일</h3>
              <div className="card-sub" style={{fontSize: 11.5}}>관련 자료 6개</div>
            </div>
            <button className="btn sm" style={{padding: '4px 8px'}}><Icon name="plus" size={10}/> 추가</button>
          </div>
          <div className="ef-file-grid" style={{flex: 1, minHeight: 0, overflow: 'auto'}}>
            {[1, 2, 3, 4, 5, 6].map(i => (
              <div key={i} className="ef-file-item" style={{padding: '8px 10px'}}>
                <Icon name="file-text" size={14}/>
                <span className="ef-file-name">파일 {i}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card" style={{padding: '14px 16px', minHeight: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column'}}>
          <div className="card-header" style={{marginBottom: 10}}>
            <div>
              <h3 className="card-title" style={{fontSize: 14.5}}>STAR 정리</h3>
              <div className="card-sub" style={{fontSize: 11.5}}>AI 자동 구조 분석</div>
            </div>
            <span className="tag" style={{background:'var(--line-2)', color:'var(--t-3)'}}>미완성</span>
          </div>
          <div style={{color: 'var(--t-2)', fontSize: 12.5, lineHeight: 1.6, marginBottom: 10}}>
            AI가 경험을 분석해 Situation·Task·Action·Result로 자동 정리합니다.
          </div>
          <div className="ef-guide-list" style={{flex: 1, minHeight: 0, overflow: 'auto', gap: 6}}>
            {['Situation', 'Task', 'Action', 'Result'].map((s, i) => (
              <div key={i} className="ef-guide-item" style={{padding: '7px 11px', fontSize: 12}}>
                <b style={{color: 'var(--primary-hover)'}}>{s[0]}</b> &nbsp;{
                  ['어떤 배경에서 참여했나요?', '맡은 역할과 목표는?', '구체적으로 무엇을 했나요?', '결과와 수치화된 성과는?'][i]
                }
              </div>
            ))}
          </div>
          <button className="btn primary sm" style={{marginTop: 10, alignSelf: 'flex-start'}} onClick={() => onNav('experienceStar')}>
            STAR 정리하러 가기 <Icon name="arrow-right" size={12}/>
          </button>
        </div>

        <div className="card" style={{padding: '14px 16px', minHeight: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column'}}>
          <div className="card-header" style={{marginBottom: 10}}>
            <div>
              <h3 className="card-title" style={{fontSize: 14.5}}>작성 가이드</h3>
              <div className="card-sub" style={{fontSize: 11.5}}>AI 분석 정확도 향상 팁</div>
            </div>
          </div>
          <div style={{color: 'var(--t-2)', fontSize: 12.5, lineHeight: 1.6, marginBottom: 10}}>
            구체적인 수치와 행동 중심으로 작성할수록 정확도가 높아집니다.
          </div>
          <div className="ef-guide-list" style={{flex: 1, minHeight: 0, overflow: 'auto', gap: 6}}>
            {[
              { key: '역할', desc: '팀에서 맡은 구체적인 역할과 책임' },
              { key: '목표', desc: '달성하려 했던 목표 또는 해결한 문제' },
              { key: '행동', desc: '직접 수행한 행동·방법론·도구 등' },
              { key: '성과', desc: '수치화된 결과, 수상 여부, 팀 기여' },
            ].map((g, i) => (
              <div key={i} className="ef-guide-item" style={{padding: '7px 11px', fontSize: 12}}>
                <b style={{color: 'var(--primary-hover)'}}>{g.key}</b> &nbsp;{g.desc}
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  </div>
);

const ExperienceFile = ({ onNav }) => {
  const [showUpload, setShowUpload] = React.useState(false);
  const [selected,   setSelected]   = React.useState(null);

  if (selected) {
    return <ExperienceFileDetail exp={selected} onBack={() => setSelected(null)} onNav={onNav}/>;
  }

  return (
    <div>
      <Topbar crumbs={['My Space', '경험파일']}/>
      <div className="fit-page">

        <div className="page-head">
          <div>
            <h1 className="page-title">경험파일</h1>
            <div className="page-sub" style={{marginTop: 3, fontSize: 12.5}}>
              나의 모든 경험을 저장하고 관리합니다 · 총 {EXP_DATA.length}개
            </div>
          </div>
          <button className="btn primary sm" onClick={() => setShowUpload(true)}>
            <Icon name="plus" size={12}/> 업로드
          </button>
        </div>

        <div className="ef-filter-bar" style={{padding: '6px 12px', marginBottom: 0, flexShrink: 0}}>
          <div className="ef-sort">
            <span>정렬</span>
            <Icon name="chevron-down" size={11}/>
            <span className="ef-sort-val">이름순</span>
          </div>
          <div style={{flex: 1}}/>
          <div className="ef-search" style={{padding: '5px 10px', minWidth: 180}}>
            <Icon name="search" size={12}/>
            <span>경험 검색…</span>
          </div>
        </div>

        <div className="fit-scroll">
          <div className="ef-grid" style={{gap: 12}}>
            {EXP_DATA.map(item => (
              <div key={item.id} className="ef-card" onClick={() => setSelected(item)} style={{padding: '14px 16px', minHeight: 160, gap: 6}}>
                <div className="ef-card-badge">{item.type}</div>
                <div className="ef-card-title" style={{fontSize: 14}}>{item.title}</div>
                <div className="ef-card-meta" style={{fontSize: 12}}>{item.date} · {item.members}명</div>
                <div className="ef-card-tags">
                  {item.tags.map((t, i) => (
                    <span key={i} className="tag" style={{fontSize: 10}}>{t}</span>
                  ))}
                </div>
              </div>
            ))}
            <div className="ef-card ef-card--add" onClick={() => setShowUpload(true)} style={{padding: '14px 16px', minHeight: 160}}>
              <Icon name="plus" size={20}/>
              <div>경험 추가</div>
            </div>
          </div>
        </div>

      </div>

      {showUpload && (
        <div className="ef-modal-overlay" onClick={() => setShowUpload(false)}>
          <div className="ef-modal" onClick={e => e.stopPropagation()}>
            <div className="ef-modal-header">
              <div>
                <h2 style={{margin: 0, fontSize: 17, fontWeight: 700, letterSpacing: '-0.015em', color: 'var(--ink)'}}>
                  경험 업로드
                </h2>
                <div style={{marginTop: 4, fontSize: 12, color: 'var(--t-3)'}}>
                  파일을 업로드하면 AI가 자동으로 STAR 구조로 정리합니다.
                </div>
              </div>
              <button className="icon-btn" onClick={() => setShowUpload(false)}>
                <Icon name="close" size={16}/>
              </button>
            </div>
            <div className="ef-modal-body">
              <div className="ef-modal-form">
                {[
                  { label: '날짜',   ph: '2024.03' },
                  { label: '종류',   ph: '공모전, 동아리, 수업…' },
                  { label: '장소',   ph: '온라인 / 서울' },
                  { label: '인원수', ph: '4명' },
                ].map((f, i) => (
                  <div key={i} className="ef-form-row">
                    <label>{f.label}</label>
                    <input type="text" placeholder={f.ph} className="ef-form-input"/>
                  </div>
                ))}
              </div>
              <div className="ef-modal-text">
                <div className="ef-upload-zone">
                  <div className="uz-icon"><Icon name="download" size={32}/></div>
                  <div className="uz-title">파일을 드래그하거나 클릭해 업로드</div>
                  <div className="uz-sub">PDF, DOCX, JPG, PNG · 최대 20MB</div>
                  <label htmlFor="ef-file-input" className="btn sm" style={{cursor: 'pointer', marginTop: 4}}>
                    <Icon name="plus" size={12}/> 파일 선택
                  </label>
                  <input type="file" id="ef-file-input" multiple style={{display: 'none'}}/>
                </div>
              </div>
            </div>
            <div className="ef-modal-footer">
              <button className="btn sm" onClick={() => setShowUpload(false)}>취소</button>
              <button className="btn primary sm">
                <Icon name="sparkle" size={12}/> 저장 · AI 분석 시작
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

window.ExperienceFile = ExperienceFile;
