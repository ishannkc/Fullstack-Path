import React from "react";
import Quiz from "./Quiz";

function Home({ setPage }) {
   function loadQuizPage() {
    setPage("quiz");
  }
  return (
    <section className="home-page">
      <h1>Quizzical</h1>
      <p>Some description if needed</p>
      <button onClick={loadQuizPage}>Start quiz</button>
    </section>
  );
}

export default Home;
