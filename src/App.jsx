import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);
  const [showScore, setShowScore] = useState(false);
  const [time, setTime] = useState(20);

  // Fetch questions from API
  useEffect(() => {
    axios
      .get("https://opentdb.com/api.php?amount=5&type=multiple")
      .then((res) => {
        const formatted = res.data.results.map((q) => ({
          question: q.question,
          options: [...q.incorrect_answers, q.correct_answer].sort(),
          answer: q.correct_answer,
        }));
        setQuestions(formatted);
      });
  }, []);

  // Timer logic
  useEffect(() => {
    if (time === 0) {
      handleNext();
      return;
    }

    const timer = setTimeout(() => {
      setTime(time - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [time]);

  const handleAnswer = (option) => {
    setSelected(option);

    if (option === questions[current].answer) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    setSelected(null);
    setTime(10);

    if (current + 1 < questions.length) {
      setCurrent(current + 1);
    } else {
      setShowScore(true);
    }
  };

  const restartQuiz = () => {
    setCurrent(0);
    setScore(0);
    setShowScore(false);
    setSelected(null);
    setTime(10);
  };

  if (questions.length === 0) return <h2>Loading...</h2>;

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Quiz App</h1>

      {showScore ? (
        <>
          <h2>
            Score: {score} / {questions.length}
          </h2>
          <button onClick={restartQuiz}>Restart Quiz</button>
        </>
      ) : (
        <>
          <h3>Time Left: {time}s</h3>

          <h2 dangerouslySetInnerHTML={{ __html: questions[current].question }} />

          {questions[current].options.map((option, i) => {
            let bg = "";

            if (selected) {
              if (option === questions[current].answer) {
                bg = "green";
              } else if (option === selected) {
                bg = "red";
              }
            }

            return (
              <div key={i}>
                <button
                  onClick={() => handleAnswer(option)}
                  style={{
                    margin: "10px",
                    padding: "10px 20px",
                    backgroundColor: bg,
                    color: "black",
                    cursor: "pointer",
                  }}
                  dangerouslySetInnerHTML={{ __html: option }}
                />
              </div>
            );
          })}

          {selected && (
            <button onClick={handleNext} style={{ marginTop: "20px" }}>
              Next
            </button>
          )}
        </>
      )}
    </div>
  );
}

export default App;