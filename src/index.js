import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Stopwatch from "./Stopwatch";

const rootElement = document.getElementById("root");
const root = createRoot(rootElement);
root.render(
  <StrictMode>
    <Stopwatch />
  </StrictMode>
);