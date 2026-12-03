import { useReducer } from "react";
import questions from "../data/questions.json";
import { QuizContext } from "./QuizContext";

const initialState = {
  userName: "",
  questions,
};

function quizReducer(state, action) {
  switch (action.type) {
    case "SET_NAME":
      return { ...state, userName: action.payload };
    default:
      return state;
  }
}

export default function QuizProvider({ children }) {
  const [state, dispatch] = useReducer(quizReducer, initialState);

  return <QuizContext.Provider value={{ state, dispatch }}>{children}</QuizContext.Provider>;
}
