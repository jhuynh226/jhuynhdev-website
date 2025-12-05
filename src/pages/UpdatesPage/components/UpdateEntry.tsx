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
      <div className="version-container">
        Version: {version}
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
        <div className="date">{timestamp}</div>
        <span className="author-text">Author: {author}</span>
      </div>
    </div>
  )
}