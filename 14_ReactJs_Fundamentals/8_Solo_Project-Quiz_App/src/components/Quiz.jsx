import React, { useEffect, useState } from "react";
import { decode, encode } from "html-entities";
import { clsx } from "clsx";

export default function Quiz({ setQuestions, questions }) {
  const [showResults, setShowResults] = useState(false);

  const score = questions.filter(
    (question) => question.selected_answer === question.correct_answer,
  ).length;

  function shuffleAnswer(correct_ans, incorrect_ans) {
    const answers = [correct_ans, ...incorrect_ans];

    for (let i = answers.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [answers[i], answers[j]] = [answers[j], answers[i]];
    }
    return answers;
  }

  function formatQuestions(data) {
    return data.map((question) => {
      return {
        ...question,
        question: decode(question.question),
        correct_answer: decode(question.correct_answer),
        incorrect_answers: question.incorrect_answers.map((answer) =>
          decode(answer),
        ),
        answers: shuffleAnswer(
          decode(question.correct_answer),
          question.incorrect_answers.map((answer) => decode(answer)),
        ),
        selected_answer: "",
      };
    });
  }

  async function getQuestions() {
    const res = await fetch(
      `https://opentdb.com/api.php?amount=5&category=9&difficulty=medium&type=multiple`,
    );
    const data = await res.json();

    // console.log((data.results))
    const formattedQuestion = formatQuestions(data.results);
    // console.log('formatted questions: ', formattedQuestion)
    setQuestions(formattedQuestion);
  }

  useEffect(() => {
    getQuestions();
  }, []);

  function loadResults(e) {
    e.preventDefault();
    setShowResults(true);
  }

  function loadNewQuiz(e) {
    e.preventDefault();
    setShowResults(false);
    getQuestions();
  }

  function selectAnswer(questionIndex, answer) {
    const updatedQuestion = questions.map((question, index) => {
      if (index === questionIndex) {
        return {
          ...question,
          selected_answer: answer,
        };
      }
      return question;
    });
    // console.log('updated question:',updatedQuestion)
    setQuestions(updatedQuestion);
  }

  return (
    <section className="quiz-page">
      <form action="">
        {questions.map((question, questionIndex) => {
          return (
            <div key={questionIndex} className="question-wrapper">
              <div className="question-block">
                <h3>{question.question}</h3>
              </div>

              <div className="options">
                {question.answers.map((answer, answerIndex) => {
                  const className = clsx({
                    "correct-answer":
                      showResults && answer === question.correct_answer,
                    "wrong-answer":
                      showResults &&
                      answer === question.selected_answer &&
                      answer !== question.correct_answer,
                  });
                  return (
                    <div key={answerIndex}>
                      <input
                        type="radio"
                        value={answer}
                        id={`q${questionIndex}-a${answerIndex}`}
                        name={`question-${questionIndex}`}
                        disabled={showResults}
                        checked={question.selected_answer === answer}
                        onChange={() => selectAnswer(questionIndex, answer)}
                      />

                      <label
                        htmlFor={`q${questionIndex}-a${answerIndex}`}
                        className={className}
                      >
                        {answer}
                      </label>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
        {!showResults ? (
          <button onClick={loadResults} className="btn-primary">
            Check answers
          </button>
        ) : (
          <div className="results-footer">
            <h2>
              You scored {score}/{questions.length} correct answers
            </h2>
            <button onClick={loadNewQuiz} className="btn-primary">
              Play again
            </button>
          </div>
        )}
      </form>
    </section>
  );
}
