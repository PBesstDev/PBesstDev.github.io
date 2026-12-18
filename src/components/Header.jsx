import TabButton from './TabButton';

const TABS = [
  { id: 'SelfAssessment', label: 'Self-Assessment' },
  { id: 'CodeReview', label: 'Code Review' },
  { id: 'Artifacts', label: 'Capstone Artifacts' },
  { id: 'Projects', label: 'Projects' },
];

export default function Header({ currentTab, onTabSelect, theme, onToggleTheme }) {
  return (
    <header className="nav">
      <button
        type="button"
        className="logo"
        onClick={() => onTabSelect('SelfAssessment')}
      >
        PBesstDev
      </button>
      <menu>
        {TABS.map((tab) => (
          <TabButton
            key={tab.id}
            isSelected={currentTab === tab.id}
            onClick={() => onTabSelect(tab.id)}
          >
            {tab.label}
          </TabButton>
        ))}
        <button
          id="theme"
          type="button"
          onClick={onToggleTheme}
          aria-label="Toggle color theme"
          title="Toggle light/dark theme"
        >
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>
      </menu>
    </header>
  );
}
