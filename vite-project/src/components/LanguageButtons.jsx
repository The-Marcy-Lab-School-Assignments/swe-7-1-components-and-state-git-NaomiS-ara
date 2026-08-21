const LanguageButtons = ({ languages, activeLanguage, onSelect }) => {
  return (
    <div className="language-buttons">
      {languages.map((language) => (
        <button
          key={language}
          className={language === activeLanguage ? 'active' : ''}
          onClick={() => onSelect(language)}
        >
          {language}
        </button>
      ))}
    </div>
  );
};

export default LanguageButtons;