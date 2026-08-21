const ClickHistory = ({ history, onClear }) => {
  return (
    <div className="click-history">
      <h3>History</h3>
      <ul>
        {history.map((language, index) => (
          <li key={index}>{language}</li>
        ))}
      </ul>
      <button onClick={onClear}>Clear History</button>
    </div>
  );
};

export default ClickHistory;