import { createRoot } from "react-dom/client";
import Campaign from "./Campaign";
import { CaseTemplate } from "./Template";
import "./theme.css";
createRoot(document.getElementById("root")!).render(
  <CaseTemplate>
    <Campaign />
  </CaseTemplate>,
);
