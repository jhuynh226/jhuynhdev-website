import "./Scores.css"

interface ScoreProps {
  scenario: string;
  rank: string;
}

export function Scores({ scenario, rank }: ScoreProps) {
  return (
    <div className="aim-score-container">
      <div className="aim-scenario">{scenario}</div>
      <div className="aim-scenario-rank">Rank: {rank}</div>
    </div>
  )
}