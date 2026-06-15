function Calculator() {
  const a = 10;
  const b = 20;
  return (
    <div>
    <h1>Welcome to calculator app</h1>
      <h1>Addition: {a + b}</h1>
      <h1>Subtraction: {a - b}</h1>
      <h1>Multiplication: {a * b}</h1>
      <h1>Division: {a / b}</h1>
    </div>
  );
}

export default Calculator;
