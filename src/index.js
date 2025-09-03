import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import Register from "./Register";
import * as serviceWorkerRegistration from "./serviceWorkerRegistration";

import { BrowserRouter, Routes, Route } from "react-router-dom";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />          {/* หน้า Login */}
        <Route path="/register" element={<Register />} /> {/* หน้า Register */}
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);

// Service Worker
serviceWorkerRegistration.register();
