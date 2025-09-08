import { useState } from "react";
import Sidebar from "../Sidebar";

export default function ManageQuiz() {
  const [quizzes, setQuizzes] = useState([
    { id: 1, name: "Quiz 1", date: "8 September 2025" },
    { id: 2, name: "Quiz 2", date: "8 September 2025" },
    { id: 3, name: "Quiz 3", date: "8 September 2025" },
    { id: 4, name: "Quiz 4", date: "8 September 2025" },
    { id: 5, name: "Quiz 5", date: "8 September 2025" },
    { id: 6, name: "Quiz 6", date: "8 September 2025" },
  ]);

  const createQuiz = () => {
    const newQuiz = {
      id: quizzes.length + 1,
      name: `Quiz ${quizzes.length + 1}`,
      date: new Date().toISOString().split("T")[0],
    };
    setQuizzes([...quizzes, newQuiz]);
  };

  const deleteQuiz = () => {
    if (quizzes.length > 0) setQuizzes(quizzes.slice(0, -1));
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
          {/* เรียก Navbar ตรงๆ */}
          <Sidebar />
    
          {/* Main Content */}
        <main className="flex flex-col flex-1 p-6 mt-14">
            <h2 className="text-2xl font-bold mb-6">Quiz</h2>
    
      <div className="flex flex-col gap-3 mb-6">
        {quizzes.map((quiz) => (
          <div
            key={quiz.id}
            className="flex items-center justify-between bg-gray-300 p-4 rounded-lg"
          >
            <div className="flex items-center gap-4">
              {/* Placeholder Circle */}
              <div className="w-12 h-12 bg-gray-400 rounded-full"></div>
              <div className="flex flex-col">
                <span className="text-base">{quiz.name}</span>
                <span className="text-sm text-gray-600">Last Edit: {quiz.date}</span>
              </div>
            </div>
            {/* Arrow */}
            <span className="text-gray-600 text-xl">{">"}</span>
          </div>
        ))}
      </div>

      {/* Buttons */}
      <button
            onClick={createQuiz}
            className="fixed bottom-24 w-72 py-3 mb-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition self-center"
            >
            Create Quiz
        </button>
        <button
            onClick={deleteQuiz}
            className="fixed bottom-12 w-72 py-3 border border-gray-400 text-gray-700 rounded-lg hover:bg-gray-100 transition self-center"
            >
            Delete Quiz
        </button>
      </main>
    </div>
  );
}
