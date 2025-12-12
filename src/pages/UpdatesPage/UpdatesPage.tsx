import { updateEntries } from "../../config/updates";
import { useHotkeyHome } from "../../hooks/useHotkeyHome.ts";
import { useBlock } from "../../hooks/useBlock.ts";
import { UpdateEntry } from "./components/UpdateEntry.tsx";
import { GridFabMenu } from "../../components/GridFabMenu.tsx";
import "./UpdatesPage.css";

export function UpdatesPage() {
  useHotkeyHome();
  useBlock();

  return (
    <div className="update-entries-container">
      <title>Update History</title>

      <GridFabMenu />

      {updateEntries.map((updateEntry, index) => {
        return (
          <UpdateEntry
            key={updateEntry.id}
            index={index}
            author={updateEntry.author}
            version={updateEntry.version}
            timestamp={updateEntry.timestamp}
            description={updateEntry.description}
          />
        );
      })}
    </div>
  );
}