const SizeButtons = ({ onIncrease, onDecrease }) => {
  return (
    <div className="size-buttons">
      <button onClick={onDecrease} aria-label="Decrease font size">A-</button>
      <button onClick={onIncrease} aria-label="Increase font size">A+</button>
    </div>
  );
};

export default SizeButtons;