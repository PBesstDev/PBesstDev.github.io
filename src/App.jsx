import { useState, useEffect } from 'react';
import Header from './components/Header';
import Body from './components/Body';
import AiChatDrawer from './components/AiChatDrawer';
import './App.css';

export default function App() {
  // Default to SelfAssessment so it appears first per SNHU Capstone rubric
  const [selectedTab, setSelectedTab] = useState('SelfAssessment');
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <>
      <Header
        currentTab={selectedTab}
        onTabSelect={setSelectedTab}
        theme={theme}
        onToggleTheme={toggleTheme}
      />
      <main>
        <Body currentView={selectedTab} onNavigate={setSelectedTab} />
      </main>
      <footer>
        <p>© {new Date().getFullYear()} PBesstDev · Computer Science ePortfolio</p>
      </footer>
      <AiChatDrawer />
    </>
  );
}
