import ProgressBar from "../components/ProgressBar";
import QuestionsCard from "../components/QuestionsCard";
import Timer from "../components/Timer";

function Quiz() {
  return (
    <div className="container mt-4">
      <Timer />
      <ProgressBar />
      <QuestionsCard />
    </div>
  );
}

export default Quiz;
