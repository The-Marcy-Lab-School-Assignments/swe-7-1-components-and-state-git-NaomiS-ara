const GreetingDisplay = ({ text, fontSize }) => {
  return (
    <h1 className="greeting" style={{ fontSize: `${fontSize}px` }}>
      {text}
    </h1>
  );
};

export default GreetingDisplay;