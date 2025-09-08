import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import HideClass from "./ClassCard";
import Sidebar from "../Sidebar";

export default function Myclass() {
  const navigate = useNavigate();
  const [classes, setClasses] = useState([
    {
      id: 1,
      name: "English Class",
      section: "1/96",
      hidden: false,
      quizData: [{ name: "Unit 2.1 Python", end: "27 March 2025 at 4:00 AM", count: 25 }],
      pollData: [{ name: "Poll 1", end: "28 March 2025", count: 24 }],
      chatData: [{ name: "Chat 1", end: "29 March 2025", count: 25 }],
    },
    {
      id: 2,
      name: "Math Class",
      section: "D506",
      hidden: false,
      quizData: [],
      pollData: [],
      chatData: [],
    },
    {
      id: 3,
      name: "Science Class",
      section: "1/96",
      hidden: false,
      quizData: [],
      pollData: [],
      chatData: [],
    },
    {
      id: 4,
      name: "History Class",
      section: "2",
      hidden: false,
      quizData: [],
      pollData: [],
      chatData: [],
    },
  ]);

  // ซ่อนคลาส → ย้ายไปล่างสุด + mark hidden = true
  const hideClass = (id) => {
    setClasses((prev) => {
      const updated = prev.map((cls) =>
        cls.id === id ? { ...cls, hidden: true } : cls
      );
      return [
        ...updated.filter((cls) => !cls.hidden),
        ...updated.filter((cls) => cls.hidden),
      ];
    });
  };

  // แสดงคลาสที่ซ่อน
  const showClass = (id) => {
    setClasses((prev) => {
      const updated = prev.map((cls) =>
        cls.id === id ? { ...cls, hidden: false } : cls
      );
      return [
        ...updated.filter((cls) => !cls.hidden),
        ...updated.filter((cls) => cls.hidden),
      ];
    });
  };

  useEffect(() => {
    // TODO: ดึงข้อมูล class ของ user จาก database (ex: Firebase)
  }, []);

  // // ฟังก์ชัน navigate ไป ClassRoom พร้อมส่ง state
  // const goToClassRoom = (cls) => {
  //   navigate(`/classroom/${cls.id}`, { state: { cls } });
  // };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Sidebar />

      <main className="flex flex-col flex-1 p-6 mt-14">
        <h2 className="text-2xl font-bold mb-6">My Class</h2>

        {/* Class List */}
        <div className="flex flex-col gap-4">
          {classes.map((cls) => (
            <HideClass
              key={cls.id}
              cls={cls}
              onHide={hideClass}
              onShow={showClass}
              onClick={() => navigate(`/classroom/${cls.id}`, { state: { cls } })} // ส่ง state ไป
            />
          ))}
        </div>

        {/* Create Button */}
        <button
          onClick={() => navigate("/createclass")}
          className="fixed bottom-10 w-72 py-3 mt-9 bg-gray-600 text-white rounded-xl hover:bg-gray-700 transition self-center"
        >
          Create Class
        </button>
      </main>
    </div>
  );
}
