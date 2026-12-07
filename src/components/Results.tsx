type ResultsProps = {
  score: number;
  totalQuestions: number;
  onRestart: () => void;
};

function Results({ score, totalQuestions, onRestart }: ResultsProps) {
  return (
    <div className="results">
      <h2>Quiz lokið!</h2>

      <p>Rétt svör: {score}</p>

      <p>Röng svör: {totalQuestions - score}</p>

      <button onClick={onRestart}>Reyna aftur</button>
    </div>
  );
}

export default Results;
