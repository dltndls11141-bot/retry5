// Main app
const App = () => {
  const [screen, setScreen] = React.useState('myspace');

  const sidebarGroup = () => {
    if (['insight', 'insightDetail', 'insightMatch'].includes(screen)) return 'insight';
    if (['experience', 'experienceProfile', 'experienceCuration', 'experienceStar'].includes(screen)) return 'experience';
    if (['experienceFile', 'starFile', 'masterResume', 'applicationManager'].includes(screen)) return 'myspace';
    if (['interviewReal', 'interviewResult'].includes(screen)) return 'interview';
    return screen;
  };

  const renderScreen = () => {
    switch (screen) {
      case 'myspace':            return <MySpace onNav={setScreen}/>;
      case 'experienceFile':     return <ExperienceFile onNav={setScreen}/>;
      case 'starFile':           return <StarFile onNav={setScreen}/>;
      case 'masterResume':       return <MasterResume onNav={setScreen}/>;
      case 'applicationManager': return <ApplicationManager onNav={setScreen}/>;
      case 'interviewReal':      return <InterviewReal onNav={setScreen}/>;
      case 'interviewResult':    return <InterviewResult onNav={setScreen}/>;
      case 'experience':         return <ExperienceLanding onNav={setScreen}/>;
      case 'experienceProfile':  return <Experience onNav={setScreen}/>;
      case 'experienceCuration': return <ExperienceCuration onNav={setScreen}/>;
      case 'experienceStar':     return <ExperienceStarReport onNav={setScreen}/>;
      case 'insight':            return <InsightLanding onNav={setScreen}/>;
      case 'insightDetail':      return <Insight onNav={setScreen}/>;
      case 'insightMatch':       return <InsightMatch onNav={setScreen}/>;
      case 'resume':             return <Resume onNav={setScreen}/>;
      case 'interview':          return <Interview onNav={setScreen}/>;
      default:                   return <MySpace onNav={setScreen}/>;
    }
  };

  return (
    <div className="app">
      <Sidebar current={sidebarGroup()} screen={screen} onNav={setScreen}/>
      <main>{renderScreen()}</main>
    </div>
  );
};

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App/>);
