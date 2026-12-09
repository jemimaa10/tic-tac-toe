interface ScoreboardProps {
  playerXLabel: string;
  playerOLabel: string;
  playerXScore: number;
  playerOScore: number;
  draws: number;
}

function Scoreboard({
  playerXLabel,
  playerOLabel,
  playerXScore,
  playerOScore,
  draws,
}: ScoreboardProps) {
  return (
    <div className="scoreboard">
      <div className="score-item">
        <span className="score-label">{playerXLabel}</span>
        <span className="score-value">{playerXScore}</span>
      </div>

      <div className="score-item">
        <span className="score-label">Draws</span>
        <span className="score-value">{draws}</span>
      </div>

      <div className="score-item">
        <span className="score-label">{playerOLabel}</span>
        <span className="score-value">{playerOScore}</span>
      </div>
    </div>
  );
}

export default Scoreboard;
