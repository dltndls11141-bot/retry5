// Sidebar + Topbar shell
const NAV = [
  {
    id: 'myspace', label: 'My Space', icon: 'home', step: null,
    sub: [
      { label: '홈',           navId: 'myspace' },
      { label: '경험파일',      navId: 'experienceFile' },
      { label: 'STAR 정리',    navId: 'starFile' },
      { label: '지원 관리',    navId: 'applicationManager' },
      { label: '마스터 자소서', navId: 'masterResume' },
    ],
  },
  {
    id: 'experience', label: '경험정리', icon: 'folder', step: 'STEP 1',
    sub: [
      { label: '커리어 프로필', navId: 'experienceProfile' },
      { label: '경험 큐레이션', navId: 'experienceCuration' },
      { label: 'STAR 레포트',   navId: 'experienceStar' },
    ],
  },
  { id: 'insight',   label: '직무/산업 분석', icon: 'bulb',  step: 'STEP 2' },
  { id: 'resume',    label: '자소서 작성',    icon: 'edit',  step: 'STEP 3' },
  { id: 'interview', label: '모의면접',       icon: 'video', step: 'STEP 4' },
];

const Sidebar = ({ current, screen, onNav }) => (
  <aside className="sidebar">

    {/* 브랜드 */}
    <div className="brand">
      <img src="logo.png" alt="CareerUp by DBpia AI" className="brand-logo"/>
    </div>

    {/* Career Flow */}
    <div className="sidebar-nav">
      <div className="nav-section-label">Career Flow</div>
      {NAV.map(item => (
        <React.Fragment key={item.id}>
          <div
            className={`nav-item ${current === item.id ? 'active' : ''}`}
            onClick={() => onNav(item.id)}
          >
            <Icon name={item.icon} size={16}/>
            <span>{item.label}</span>
            {item.step && <span className="step-num">{item.step}</span>}
            {item.sub && (
              <span className="nav-chevron">
                <Icon name={current === item.id ? 'chevron-down' : 'chevron-right'} size={11}/>
              </span>
            )}
          </div>
          {item.sub && current === item.id && (
            <div className="nav-submenu">
              {item.sub.map((s, i) => (
                <div
                  key={i}
                  className={`nav-subitem ${screen === s.navId ? 'active' : ''}`}
                  onClick={() => s.navId && onNav(s.navId)}
                >
                  <span className="sub-dot"/>
                  {s.label}
                </div>
              ))}
            </div>
          )}
        </React.Fragment>
      ))}
    </div>

    {/* Library */}
    <div className="sidebar-library">
      <div className="nav-section-label">Library</div>
      <div className="nav-item">
        <Icon name="book" size={16}/>
        <span>DBpia 논문 라이브러리</span>
      </div>
      <div className="nav-item">
        <Icon name="briefcase" size={16}/>
        <span>지원 관리</span>
      </div>
    </div>

    {/* 유저 */}
    <div className="sidebar-bottom">
      <div className="user">
        <div className="avatar">YS</div>
        <div className="user-meta">
          <div className="user-name">정주아</div>
          <div className="user-plan">PRO · 2026 졸업</div>
        </div>
      </div>
    </div>

  </aside>
);

const Topbar = ({ crumbs = [] }) => (
  <div className="topbar">
    <div className="crumbs">
      {crumbs.map((c, i) => (
        <React.Fragment key={i}>
          {i > 0 && <span className="sep">/</span>}
          <span className={i === crumbs.length - 1 ? 'cur' : ''}>{c}</span>
        </React.Fragment>
      ))}
    </div>
    <div className="spacer"/>
    <div className="search">
      <Icon name="search" size={14}/>
      <span>경험·논문·JD 통합 검색</span>
    </div>
    <button className="icon-btn" title="알림"><Icon name="bell" size={16}/></button>
    <button className="icon-btn" title="히스토리"><Icon name="history" size={16}/></button>
  </div>
);

window.Sidebar = Sidebar;
window.Topbar = Topbar;
window.NAV = NAV;
