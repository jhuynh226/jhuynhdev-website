import "./UpdateEntry.css";

interface UpdateEntryProps {
  author: string;
  version: string;
  timestamp: string;
  description: string[];
}

export function UpdateEntry({ author, version, timestamp, description }: UpdateEntryProps) {
  return (
    <div className="update-entry-container">
      <div className="version-text">
        Version: {version} - {timestamp}
      </div>

      <ul className="description-container">
        {description.map((bulletpoint, i) => (
          <li
            key={i}
            className="description-text"
          >
            {bulletpoint}
          </li>
        ))}
      </ul>

      <div className="author-container">
        <span className="author-text">Author: {author}</span>
      </div>
    </div>
  )
}