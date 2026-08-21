const ThemeToggle = ({ isDarkMode, onToggle }) => {
  return (
    <button className="theme-toggle" onClick={onToggle}>
      {isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
    </button>
  );
};

export default ThemeToggle;
