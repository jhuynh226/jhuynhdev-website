import { HomeIcon } from "../../components/HomeIcon/HomeIcon.tsx";
import { updateEntries } from "../../config/updates";
import { UpdateEntry } from "./components/UpdateEntry.tsx";
import "./UpdatesPage.css";

export function UpdatesPage() {
  return (
    <div className="update-entries-container">
      <HomeIcon />

      {updateEntries.map((updateEntry) => {
        return (
          <UpdateEntry
            key={updateEntry.id}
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