/* STAR 정리 — fit-to-viewport grid + detail 2×2 */

const STAR_DATA = [
  { id: 1, title: 'LG전자 성수동 브랜드 전시 운영', type: '브랜드전시', date: '2024.11.22', members: 8, tags: ['현장운영', '문제해결', '위기대응'],
    star: {
      s: '2024년 11월 22일, LG전자 성수동 브랜드 전시 개막 당일 새벽 5시. 11개 모니터 합성 영상 중 4대가 재생되지 않는 상황. 임원진 도착(오전 9시)까지 4시간 남은 상황에서 에이전시는 모두 퇴근, 학생 인력만 현장에 남아있었음.',
      t: '11대 모니터가 하나의 화면처럼 합쳐져야 하는 구조상, 단 하나라도 어긋나면 전시 컨셉 자체가 무너짐. 외부 도움 요청 불가, 4시간 안에 자력 해결 필요.',
      a: '"비교 분석 → 차이 식별 → 가설 → 검증" 디버깅 사이클을 적용. 작동 7대 vs 비작동 4대 파일 비교 → 용량 차이 발견 → 4차례 가설 검증 끝에 원본 소스 손상 발견 → 영상 재교체. 오전 8시 10분, 임원 도착 50분 전 복구 완료.',
      r: '전시 정상 개막. 5일 운영 후 LG전자 측으로부터 강남 플래그십 스토어 앙코르 제안 수령. 극한 압박 상황에서도 체계적 가설 검증의 우수성 체득.',
    }},
  { id: 2, title: '잠바주스 산학협력', type: '산학', date: '2024.06', members: 5, tags: ['마케팅', 'F&B'],
    star: {
      s: 'F&B 브랜드 잠바주스와의 산학 프로젝트에서 마케팅 전략 담당',
      t: '결제 전환율 개선을 위한 타겟 상권 분석 및 캠페인 기획',
      a: '고객 POS 데이터 분석, 경쟁사 벤치마킹, 타겟 페르소나 설계 후 캠페인 3종 제안',
      r: '결제 전환율 15% 개선, 산학 프레젠테이션 최우수 평가',
    }},
  { id: 3, title: 'GRU 학회 팀장', type: '동아리', date: '2023.09', members: 12, tags: ['리더십'],
    star: {
      s: '교내 마케팅·창업 학회 GRU에서 팀장 역할 수행',
      t: '분기 KPI 3건 달성 및 12명 팀원 운영',
      a: '주간 스탠드업 도입, OKR 기반 목표 설정, 역량별 업무 배분',
      r: 'KPI 3건 전원 달성, 팀원 만족도 4.7 / 5.0',
    }},
  { id: 4, title: '데이터 분석 공모전', type: '공모전', date: '2023.12', members: 3, tags: ['Python', '데이터'],
    star: {
      s: '전국 대학생 데이터 분석 공모전 참가',
      t: '소비자 리뷰 데이터에서 인사이트 도출 및 전략 제시',
      a: 'Python 텍스트 마이닝으로 5만 건 분석, 감성 분류 모델 구축',
      r: '우수상 수상 (전체 참가팀 상위 8%)',
    }},
  { id: 5, title: '교내 마케팅 스터디', type: '스터디', date: '2023.06', members: 6, tags: ['마케팅'],
    star: {
      s: '마케팅 전공 동기 6명과 스터디 그룹 구성',
      t: '주요 브랜드 케이스 스터디 발표 및 분석',
      a: '주 1회 케이스 발표, 피드백 루틴, 외부 마케터 특강 2회',
      r: '발표 역량 향상, 팀원 전원 마케팅 인턴 취업',
    }},
];

const StarDetailCard = ({ exp, onBack }) => (
  <div>
    <Topbar crumbs={['My Space', 'STAR 정리', exp.title]}/>
    <div className="fit-page">

      <div style={{display: 'flex', alignItems: 'center', gap: 12, flexShrink: 0}}>
        <button className="btn sm" onClick={onBack}>
          <Icon name="chevron-left" size={12}/> 뒤로가기
        </button>
        <div>
          <h1 className="page-title" style={{margin: 0, fontSize: 20}}>{exp.title}</h1>
          <div className="page-sub" style={{marginTop: 2, fontSize: 12}}>{exp.date} · {exp.type}</div>
        </div>
        <div style={{marginLeft: 'auto'}}>
          <button className="btn sm"><Icon name="edit" size={12}/> 수정</button>
        </div>
      </div>

      <div className="star-grid" style={{flex: 1, minHeight: 0, gap: 12}}>
        {[
          { key: 's', label: 'Situation', hint: '어떤 상황·배경에서 시작되었나요?' },
          { key: 't', label: 'Task',      hint: '맡은 역할과 해결할 과제는?' },
          { key: 'a', label: 'Action',    hint: '구체적으로 어떤 행동을?' },
          { key: 'r', label: 'Result',    hint: '결과와 수치화 가능한가?' },
        ].map(({ key, label, hint }) => (
          <div key={key} className="star-cell card" style={{padding: '14px 16px', minHeight: 0, overflow: 'hidden'}}>
            <div className="star-cell-head" style={{marginBottom: 10}}>
              <div className="star-letter" style={{width: 32, height: 32, fontSize: 14}}>{key.toUpperCase()}</div>
              <div>
                <div className="star-label" style={{fontSize: 11}}>{label}</div>
                <div style={{fontSize: 11, color: 'var(--t-4)', marginTop: 2}}>{hint}</div>
              </div>
            </div>
            <div className="star-cell-body" style={{fontSize: 13, lineHeight: 1.7, overflow: 'auto', minHeight: 0}}>
              {exp.star[key]}
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const StarFile = ({ onNav }) => {
  const [selected, setSelected] = React.useState(null);
  if (selected) return <StarDetailCard exp={selected} onBack={() => setSelected(null)}/>;

  return (
    <div>
      <Topbar crumbs={['My Space', 'STAR 정리']}/>
      <div className="fit-page">

        <div className="page-head">
          <div>
            <h1 className="page-title">STAR 정리</h1>
            <div className="page-sub" style={{marginTop: 3, fontSize: 12.5}}>
              경험별 STAR 구조 분석을 확인하고 편집합니다 · 총 {STAR_DATA.length}개
            </div>
          </div>
          <button className="btn primary sm"><Icon name="plus" size={12}/> 경험 추가</button>
        </div>

        <div className="ef-filter-bar" style={{padding: '6px 12px', flexShrink: 0, marginBottom: 0}}>
          <div className="ef-sort">
            <span>정렬</span>
            <Icon name="chevron-down" size={11}/>
            <span className="ef-sort-val">최신순</span>
          </div>
          <div style={{flex: 1}}/>
          <div className="ef-search" style={{padding: '5px 10px', minWidth: 180}}>
            <Icon name="search" size={12}/>
            <span>경험 검색…</span>
          </div>
        </div>

        <div className="fit-scroll">
          <div className="ef-grid" style={{gap: 12}}>
            {STAR_DATA.map(item => (
              <div key={item.id} className="ef-card" onClick={() => setSelected(item)} style={{padding: '14px 16px', minHeight: 160, gap: 6}}>
                <div className="ef-card-badge">{item.type}</div>
                <div className="ef-card-title" style={{fontSize: 14}}>{item.title}</div>
                <div className="ef-card-meta" style={{fontSize: 12}}>{item.date}</div>
                <div className="ef-card-tags">
                  {item.tags.map((t, i) => <span key={i} className="tag" style={{fontSize: 10}}>{t}</span>)}
                </div>
                <div style={{marginTop: 'auto', paddingTop: 6, fontSize: 11, color: 'var(--primary-hover)', display: 'flex', alignItems: 'center', gap: 4, fontWeight: 600, whiteSpace: 'nowrap'}}>
                  <Icon name="check" size={11} strokeWidth={2.5}/> STAR 완성
                </div>
              </div>
            ))}
            <div className="ef-card ef-card--add" style={{padding: '14px 16px', minHeight: 160}}>
              <Icon name="plus" size={20}/>
              <div>경험 추가</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

window.StarFile = StarFile;
