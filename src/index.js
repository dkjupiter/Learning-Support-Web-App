import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import Register from "./Register";
import Myclass from "./ManageClass/Myclass";
import CreateClass from "./ManageClass/CreateClass";
import HideClass from "./ManageClass/ClassCard";
import ManageQuiz from "./Quiz/ManageQuiz";
import Avatar from "./Avatar";
import ClassRoom from "./ByClass/ClassRoom"; // <-- เพิ่ม
import * as serviceWorkerRegistration from "./serviceWorkerRegistration";

import { BrowserRouter, Routes, Route } from "react-router-dom";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />          {/* หน้า Login */}
        <Route path="/register" element={<Register />} /> {/* หน้า Register */}
        <Route path="/myclass" element={<Myclass />} /> {/* หน้า MyClass */}
        <Route path="/createclass" element={<CreateClass />} /> {/* หน้า Create Class */}
        <Route path="/hideclass" element={<HideClass />} /> {/* หน้า Hide Class */}
        <Route path="/managequiz" element={<ManageQuiz />} /> {/* หน้า Quiz */}
        <Route path="/avatar" element={<Avatar />} /> {/* หน้า Avatar */}
        <Route path="/classroom/:id" element={<ClassRoom />} /> {/* <-- เพิ่ม */}
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);

// Service Worker
serviceWorkerRegistration.register();
