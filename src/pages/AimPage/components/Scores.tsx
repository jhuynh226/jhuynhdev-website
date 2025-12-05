import "./Scores.css"

interface ScoreProps {
  scenario: string;
  rank: string;
}

export function Scores({ scenario, rank }: ScoreProps) {
  return (
    <div className="score-container">
      <div className="scenario">{scenario}</div>
      <div className="scenario-rank">Rank: {rank}</div>
    </div>
  )
}