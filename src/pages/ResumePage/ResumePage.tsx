import { useHotkeyHome } from "../../hooks/useHotkeyHome";
import { ResumePDF } from "./components/ResumePDF";
import { GridFabMenu } from "../../components/GridFabMenu";
import "./ResumePage.css";

export function ResumePage() {
  useHotkeyHome();

  return (
    <div className="resume-page-container">
      <title>Resume</title>
      <GridFabMenu />

      <ResumePDF />
    </div>
  );
}