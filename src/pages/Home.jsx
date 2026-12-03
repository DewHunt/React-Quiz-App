import { useState } from "react";

function Home() {
  const [name, setName] = useState("");

  const startQuiz = () => {
    if (!name.trim()) return alert("Please enter your name to start the quiz.");
  };

  return (
    <div className="container text-center mt-5">
      <h1 className="fw-bold mb-4">React Quiz Challenge</h1>
      <input
        type="text"
        className="form-control w-50 mx-auto mb-3"
        autoComplete="off"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button className="btn btn-primary btn-lg" onClick={startQuiz}>
        Start Quiz
      </button>
    </div>
  );
}

export default Home;
