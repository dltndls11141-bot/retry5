/* Experience Landing — fit-to-viewport entry */
const ExperienceLanding = ({ onNav }) => (
  <div>
    <Topbar crumbs={['Step 1', '경험정리']}/>
    <div className="fit-page" style={{justifyContent: 'center', alignItems: 'center', padding: '40px 22px'}}>

      <div style={{textAlign: 'center', marginBottom: 24, maxWidth: 520}}>
        <div className="eyebrow" style={{marginBottom: 10, color: 'var(--primary-hover)'}}>STEP 1 · 경험정리</div>
        <h1 className="page-title" style={{marginBottom: 8}}>경험 파일을 선택해주세요</h1>
        <div className="page-sub" style={{fontSize: 13}}>
          AI가 분석할 경험 자료를 불러오거나 새로 업로드합니다.
        </div>
      </div>

      <div style={{display: 'flex', flexDirection: 'column', gap: 12, width: 480, maxWidth: '100%'}}>
        <div className="exp-landing-option primary" onClick={() => onNav('experienceProfile')} style={{width: 'auto', padding: '18px 22px'}}>
          <div className="elo-circle" style={{width: 46, height: 46}}><Icon name="folder" size={20}/></div>
          <div className="elo-text">
            <div className="elo-title">업로드된 파일로 진행</div>
            <div className="elo-desc">기존에 저장된 경험 파일을 불러옵니다</div>
            <div className="elo-badge"><span className="tag mint">11개의 경험 저장됨</span></div>
          </div>
          <Icon name="chevron-right" size={18} style={{color: 'var(--primary)', flexShrink: 0}}/>
        </div>

        <div className="exp-landing-option" onClick={() => onNav('experienceFile')} style={{width: 'auto', padding: '18px 22px'}}>
          <div className="elo-circle" style={{width: 46, height: 46}}><Icon name="plus" size={20}/></div>
          <div className="elo-text">
            <div className="elo-title">파일 추가 업로드하기</div>
            <div className="elo-desc">이력서·자기소개서·포트폴리오를 새로 업로드합니다</div>
          </div>
          <Icon name="chevron-right" size={18} style={{color: 'var(--t-4)', flexShrink: 0}}/>
        </div>
      </div>

    </div>
  </div>
);

window.ExperienceLanding = ExperienceLanding;
