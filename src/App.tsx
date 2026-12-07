import { useState } from "react";
import { questions } from "./questions";
import Question from "./components/Question";
import Results from "./components/Results";
import "./App.css";

function App() {
  const [started, setStarted] = useState<boolean>(false);
  const [currentQuestion, setCurrentQuestion] = useState<number>(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [score, setScore] = useState<number>(0);
  const [quizFinished, setQuizFinished] = useState<boolean>(false);

  const handleAnswerSelect = (index: number) => {
    if (selectedAnswer !== null) return;

    setSelectedAnswer(index);

    if (index === questions[currentQuestion].correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestion === questions.length - 1) {
      setQuizFinished(true);
    } else {
      setCurrentQuestion((prev) => prev + 1);
      setSelectedAnswer(null);
    }
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setScore(0);
    setQuizFinished(false);
    setStarted(false);
  };

  if (!started) {
    return (
      <div className="home">
        <h1>React Quiz App</h1>

        <p>Prófaðu þekkinguna þína!</p>

        <button onClick={() => setStarted(true)}>Byrja Quiz</button>
      </div>
    );
  }

  if (quizFinished) {
    return (
      <Results
        score={score}
        totalQuestions={questions.length}
        onRestart={restartQuiz}
      />
    );
  }

  return (
    <Question
      questionData={questions[currentQuestion]}
      currentQuestion={currentQuestion}
      totalQuestions={questions.length}
      selectedAnswer={selectedAnswer}
      onAnswerSelect={handleAnswerSelect}
      onNextQuestion={handleNextQuestion}
    />
  );
}

export default App;
