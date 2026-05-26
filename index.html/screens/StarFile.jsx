/* STAR 정리 — fit-to-viewport grid + detail 2×2 */

const STAR_DATA = [
  { id: 1, title: 'LG전자 성수동 브랜드 전시 운영', type: '브랜드전시', date: '2024.11.22', members: 8, tags: ['현장운영', '문제해결', '위기대응'],
    star: {
      s: '2024년 11월 22일, LG전자 성수동 브랜드 전시 개막 당일 새벽 5시. 11개 모니터 합성 영상 중 4대가 재생되지 않는 상황. 임원진 도착(오전 9시)까지 4시간 남은 상황에서 에이전시는 모두 퇴근, 학생 인력만 현장에 남아있었음.',
      t: '11대 모니터가 하나의 연속 화면으로 합성되는 멀티디스플레이 구조였기 때문에, 단 1대라도 영상이 끊기면 전시의 핵심 컨셉 자체가 붕괴하는 구조. 에이전시·담당자 모두 퇴근 상태라 외부 연락 불가. 임원진 도착까지 남은 4시간 안에 현장 학생 인력만으로 원인 파악→수정→검증을 모두 완료해야 했음. 오작동 재현, 파일 무결성 확인, 재생 환경 변수 통제까지 모든 단계를 표준 장비 없이 진행해야 하는 고난도 제약 상황.',
      a: '"비교 분석 → 차이 식별 → 가설 → 검증" 디버깅 사이클을 적용. 작동 7대 vs 비작동 4대 파일 비교 → 용량 차이 발견 → 4차례 가설 검증 끝에 원본 소스 손상 발견 → 영상 재교체. 오전 8시 10분, 임원 도착 50분 전 복구 완료.',
      r: '오전 8시 10분, 임원진 도착 50분 전 전 디스플레이 정상 복구 완료. 전시 예정대로 정상 개막. 5일간 운영 기간 동안 단 한 건의 기술 트러블 없이 마무리. 운영 종료 후 LG전자 담당자로부터 "강남 플래그십 스토어 앙코르 전시" 공식 제안을 수령. 해당 경험을 통해 "비교 분석 → 차이 식별 → 가설 설정 → 검증" 디버깅 프레임워크가 비기술 직군에서도 유효함을 직접 입증. 극한 시간 압박 상황에서 패닉 없이 체계적 문제해결 루틴을 적용하는 역량이 현업에서도 통용될 수 있다는 확신 획득.',
    }},
  { id: 2, title: '잠바주스 산학협력', type: '산학', date: '2024.06', members: 5, tags: ['마케팅', 'F&B'],
    star: {
      s: '2024년 4월, F&B 브랜드 잠바주스와의 산학협력 프로젝트에 마케팅 전략 팀원으로 참여. 8개 매장을 직접 방문하고 대기 중인 고객 30명을 인터뷰한 결과, "메뉴·가격보다 공간의 분위기와 직원의 에너지 때문에 재방문한다"는 핵심 인사이트를 발견. 기존 전략 방향을 BX(브랜드 경험) 중심으로 전환하는 팀 내 논의를 이끌었음.',
      t: '기존 결제 전환율 8.3%를 최소 20% 이상 개선하기 위한 타겟 상권 분석과 캠페인 기획 전담. "Experience Seeker(경험 탐색형 MZ 2535)" 타겟 세그먼트를 재정의하고, 브랜드 JD가 요구하는 "데이터 기반 의사결정"과 "경험 설계 역량"을 3개월 내 실증.',
      a: '매장별 POS 데이터 12주치 분석 → 구매 전환율 높은 시간대·상권 특성 도출. 경쟁사(스무디킹·쥬시) 현장 조사 3회 실시. 핵심 타겟 페르소나 3종 설정 후 "첫방문 체험 이벤트", "SNS 인증 리워드", "시즌 한정 플레이버 런칭" 3종 캠페인 설계. 캠페인별 예상 전환율 시뮬레이션 제시.',
      r: '프레젠테이션에서 결제 전환율 +15% 개선 방안으로 최우수 평가 수령. 잠바주스 실무팀이 캠페인 1건 실제 파일럿 도입 의사 표명. 심사위원으로부터 "데이터를 고객 스토리로 연결하는 역량"이라는 구체적 피드백 수령.',
    }},
  { id: 3, title: 'GRU 학회 팀장', type: '동아리', date: '2023.09', members: 12, tags: ['리더십'],
    star: {
      s: '교내 마케팅·창업 학회 GRU에서 팀장으로 선출. 직전 분기 KPI 달성률 47%에 그친 팀을 인수받았으며, 15명 팀원 중 4명이 이탈을 고려하는 상황. 목표 불명확·역할 중복이 핵심 원인이었으며, 학회 존폐 위기 속에서 신뢰 회복이 최우선 과제였음.',
      t: '1개 분기(3개월) 안에 KPI 3건 전원 달성: 콘텐츠 조회수 10만, 외부 강연 유치 2회, 신규 멤버 모집 10명. 동시에 팀원 이탈 방지 및 만족도 4.0 이상 유지라는 정성적 목표 병행.',
      a: '취임 첫 주 전원 1:1 면담 실시 → 불만 원인 "목표 불명확·역할 중복" 확인. 주간 15분 스탠드업 도입 및 OKR 기반 분기 목표 문서화. 역량 인터뷰 기반으로 팀원별 강점 파악 후 콘텐츠/운영/기획 3트랙으로 재편성. 외부 마케터 초청 특강 2회 직접 섭외 및 진행.',
      r: 'KPI 3건 전원 달성(조회수 12.4만·외부 강연 2회·신규 멤버 12명). 팀원 만족도 4.7/5.0으로 전 분기 대비 +2.1 상승. "가장 성장한 분기"라는 팀원 피드백 다수. 이후 2기 팀장 선발 시 현 팀원 2명 자발 지원.',
    }},
  { id: 4, title: '데이터 분석 공모전', type: '공모전', date: '2023.12', members: 3, tags: ['Python', '데이터'],
    star: {
      s: '2023년 12월 전국 대학생 데이터 분석 공모전 "DCA 2023"에 팀원 3명으로 참가. 주제는 "전국 편의점 리뷰 데이터 기반 소비자 인사이트 도출 및 전략 제안". 총 241팀 참가. 비정형 텍스트 5만 건이라는 데이터 규모와 2주라는 촉박한 일정이 주어진 상황.',
      t: '비정형 텍스트 리뷰 데이터 5만 건에서 의미 있는 패턴을 추출하고, 단순 시각화를 넘어 실무 적용 가능한 브랜드 전략 제안으로 연결하는 것. "데이터 → 인사이트 → 전략"의 전 과정을 2주 내 완성.',
      a: 'Python KoNLPy + VADER 감성 분류 모델 구축 → 긍/부정 클러스터 5개 도출. 워드클라우드·빈도 분석으로 핵심 불만 키워드 "도시락 온도·신선도" 특정. CU·GS25·세븐일레븐 3사 비교 매트릭스 작성 → 차별화 포인트 도출. 최종 발표는 "인사이트 → 가설 → 검증 → 전략" 순 구성.',
      r: '우수상 수상(전체 241팀 상위 8%). 심사위원 "데이터 해석의 비즈니스 맥락화가 탁월"이라는 평가. 발표 자료가 공모전 공식 사이트 우수 사례로 게재되어 후속 팀들의 참고 자료로 활용됨.',
    }},
  { id: 5, title: '교내 마케팅 스터디', type: '스터디', date: '2023.06', members: 6, tags: ['마케팅'],
    star: {
      s: '2023년 6월, 마케팅 전공 동기 6명이 자체 결성한 "실전 케이스 스터디 그룹". 학교 수업이 이론 중심이라 실무 감각이 부족하다는 공통 문제의식이 출발점. 초기 2주간 진행 방식·방향성 이견으로 정체를 겪었으나 운영 규칙 합의 후 본격 가동.',
      t: '한 학기(16주) 동안 팀원 전원이 최소 1개 브랜드 케이스를 독립 발표하고, 구조화된 피드백 루틴을 정착시킬 것. 학기 말까지 외부 마케터 특강 2회 이상 유치하여 현업과의 격차 파악.',
      a: '주 1회 정기 세션(2시간): 케이스 발표 → 15분 구조화 피드백 → 다음 주 개선안 반영. "무조건 칭찬 금지, 반드시 데이터로 근거 제시" 피드백 규칙 직접 설계. LinkedIn으로 현직 마케터 6명에게 DM 섭외, 2명 특강 성사. 발표 아카이브 Notion 구축으로 누적 공유.',
      r: '16주간 케이스 발표 총 14건 완료. 팀원 5명 전원 마케팅 인턴십 합격(네이버·CJ·롯데 등). "발표 전후로 논리 구조가 확실히 달라졌다"는 팀원 공통 피드백. 스터디 자료가 후배 기수에 전달되며 3기까지 이어짐.',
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
            <div className="star-cell-body" style={{fontSize: 14, lineHeight: 1.85, overflow: 'auto', minHeight: 0}}>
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
                <div style={{fontSize: 11.5, color: 'var(--t-3)', lineHeight: 1.55, overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', marginTop: 4}}>
                  {item.star.s}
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
