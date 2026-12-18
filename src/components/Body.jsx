import SelfAssessment from './SelfAssessment';
import CodeReview from './CodeReview';
import Artifacts from './Artifacts';
import Projects from './Projects';

export default function Body({ currentView, onNavigate }) {
  switch (currentView) {
    case 'SelfAssessment':
      return <SelfAssessment onNavigate={onNavigate} />;
    case 'CodeReview':
      return <CodeReview />;
    case 'Artifacts':
      return <Artifacts />;
    case 'Projects':
      return <Projects />;
    default:
      return <SelfAssessment onNavigate={onNavigate} />;
  }
}
