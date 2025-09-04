// src/main.tsx

import React from "react";
import ReactDOM from "react-dom/client";
import App from "./components/App";
import "modern-normalize";
// Підсумок

// Нормалізація дозволяє усунути різницю у поведінці
//  елементів у різних браузерах.
// modern-normalize – сучасна легка бібліотека для цього.
// Якщо TypeScript "не бачить" модуль,
//  достатньо оголосити його в declarations.d.ts
// Глобальні стилі (global.css) 
// – зручне місце для скидання базових відступів,
//  стилів для зображень тощо.

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
