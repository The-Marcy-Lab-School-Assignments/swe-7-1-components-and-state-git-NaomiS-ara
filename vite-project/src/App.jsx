import { useState } from 'react'

import './App.css'

import { useState } from 'react';
import SizeButtons from './components/SizeButtons';
import GreetingDisplay from './components/GreetingDisplay';
import LanguageButtons from './components/LanguageButtons';
import ThemeToggle from './components/ThemeToggle';
import ClickHistory from './components/ClickHistory';

const TRANSLATIONS = {
  English: 'Good Morning',
  Spanish: 'Buenos Días',
  French: 'Bonjour',
  Portuguese: 'Bom Dia',
  'Haitian Creole': 'Bonjou',
  Japanese: 'おはようございます',
};



const LANGUAGES = ['English', 'Spanish', 'French', 'Portuguese', 'Haitian Creole', 'Japanese'];

const GREETINGS = ['Good Morning', 'Buenos Días', 'Bonjour', 'Bom Dia', 'Bonjou', 'おはようございます'];
export default function App() {
  const [language, setLanguage]     = useState('English');
  const [fontSize, setFontSize]     = useState(32);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [history, setHistory]       = useState([]);

  const handleLanguageChange = (lang) => {
    setLanguage(lang);
    setHistory((prev) => [lang, ...prev].slice(0, 5));
  };

  const handleIncrease = () => setFontSize((s) => Math.min(s + 4, 72));
  const handleDecrease = () => setFontSize((s) => Math.max(s - 4, 12));
  const handleThemeToggle = () => setIsDarkMode((d) => !d);
  const handleClearHistory = () => setHistory([]);

  const appStyle = {
    backgroundColor: isDarkMode ? '#000' : '#fff',
    color: isDarkMode ? '#fff' : '#000',
    minHeight: '100vh',
    padding: '2rem',
  };

  return (
    <div style={appStyle}>
      <ThemeToggle isDarkMode={isDarkMode} onToggle={handleThemeToggle} />
      <SizeButtons onIncrease={handleIncrease} onDecrease={handleDecrease} />
      <GreetingDisplay greeting={TRANSLATIONS[language]} fontSize={fontSize} />
      <LanguageButtons
        languages={Object.keys(TRANSLATIONS)}
        activeLanguage={language}
        onSelect={handleLanguageChange}
      />
      <ClickHistory history={history} onClear={handleClearHistory} />
    </div>
  );
}