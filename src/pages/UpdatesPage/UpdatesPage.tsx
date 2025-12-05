import { HomeIcon } from "../../components/HomeIcon/HomeIcon.tsx";
import { useEffect } from "react";
import { updateEntries } from "../../config/updates";
import { UpdateEntry } from "./components/UpdateEntry.tsx";
import "./UpdatesPage.css";

export function UpdatesPage() {
  useEffect(() => {
    document.body.classList.add('updates-page');
    document.documentElement.classList.add('updates-page');
    return () => {
      document.body.classList.remove('updates-page');
      document.documentElement.classList.remove('updates-page');
    };
  }, []);

  return (
    <div className="update-entries-container">
      <title>Update History</title>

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

      <div className="bottom-spacer"></div>
    </div>
  );
}