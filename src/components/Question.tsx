type QuestionProps = {
  questionData: {
    id: number;
    question: string;
    options: string[];
    correctIndex: number;
  };
  currentQuestion: number;
  totalQuestions: number;
  selectedAnswer: number | null;
  onAnswerSelect: (index: number) => void;
  onNextQuestion: () => void;
};

function Question({
  questionData,
  currentQuestion,
  totalQuestions,
  selectedAnswer,
  onAnswerSelect,
  onNextQuestion,
}: QuestionProps) {
  return (
    <div className="quiz-container">
      <p className="question-counter">
        Spurning {currentQuestion + 1} af {totalQuestions}
      </p>

      <h2>{questionData.question}</h2>

      <div className="options">
        {questionData.options.map((option, index) => {
          let buttonClass = "";

          if (selectedAnswer !== null) {
            if (index === questionData.correctIndex) {
              buttonClass = "correct";
            } else if (index === selectedAnswer) {
              buttonClass = "wrong";
            }
          }

          return (
            <button
              key={index}
              className={buttonClass}
              onClick={() => onAnswerSelect(index)}
              disabled={selectedAnswer !== null}
            >
              {option}
            </button>
          );
        })}
      </div>

      <button
        className="next-btn"
        onClick={onNextQuestion}
        disabled={selectedAnswer === null}
      >
        Næsta spurning
      </button>
    </div>
  );
}

export default Question;
