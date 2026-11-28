import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ChatAIApp } from "./modules/ChatAIApp.tsx";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ChatAIApp />
  </StrictMode>,
);
