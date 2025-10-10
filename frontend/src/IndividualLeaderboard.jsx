
// Sample static data for players
const players = [
  { id: 1, name: "Tony Stark", email: "tony@stark.com", score: 500, avatar_color: "#d7263d", teams: { name: "Stark Industries" } },
  { id: 2, name: "Steve Rogers", email: "steve@avengers.com", score: 420, avatar_color: "#273c75", teams: { name: "Avengers" } },
  { id: 3, name: "Peter Quill", email: "peter@guardians.com", score: 390, avatar_color: "#f46036", teams: { name: "Guardians" } },
  { id: 4, name: "Natasha Romanoff", email: "natasha@shield.com", score: 320, avatar_color: "#1abc9c", teams: { name: "S.H.I.E.L.D." } },
  { id: 5, name: "Logan", email: "logan@xmen.com", score: 250, avatar_color: "#8e44ad", teams: { name: "X-Men" } },
];

const getRankClass = (index) => {
  if (index === 0) return 'rank-gold';
  if (index === 1) return 'rank-silver';
  if (index === 2) return 'rank-bronze';
  return '';
};

const getRankMedal = (index) => {
  if (index === 0) return '🥇';
  if (index === 1) return '🥈';
  if (index === 2) return '🥉';
  return index + 1;
};

function IndividualLeaderboard() {
  return (
    <div className="leaderboard-container">
      <div className="leaderboard-background"></div>

      <div className="leaderboard-content">
        <div className="leaderboard-header">
          <div className="marvel-logo-small">
            <h1>MARVEL</h1>
          </div>
          <h2 className="leaderboard-title">INDIVIDUAL RANKINGS</h2>
          <p className="leaderboard-subtitle">Elite Heroes Leaderboard</p>
        </div>

        <div className="leaderboard-table">
          <div className="table-header">
            <div className="col-rank">RANK</div>
            <div className="col-name">PLAYER NAME</div>
            <div className="col-team">TEAM</div>
            <div className="col-score">SCORE</div>
          </div>

          <div className="table-body">
            {players.length === 0 ? (
              <div className="no-data">
                <p>No players registered yet</p>
              </div>
            ) : (
              players
                .sort((a, b) => b.score - a.score)
                .map((player, index) => (
                  <div key={player.id} className={`table-row ${getRankClass(index)}`}>
                    <div className="col-rank">
                      <span className="rank-badge">{getRankMedal(index)}</span>
                    </div>
                    <div className="col-name">
                      <div className="player-avatar" style={{ backgroundColor: player.avatar_color }}>
                        {player.name.charAt(0).toUpperCase()}
                      </div>
                      <div className="player-info">
                        <span className="player-name">{player.name}</span>
                        <span className="player-email">{player.email}</span>
                      </div>
                    </div>
                    <div className="col-team">
                      <span className="team-badge">
                        {player.teams ? player.teams.name : 'No Team'}
                      </span>
                    </div>
                    <div className="col-score">
                      <span className="score-value">{player.score.toLocaleString()}</span>
                    </div>
                  </div>
                ))
            )}
          </div>
        </div>

        <div className="leaderboard-footer">
          <p>Static demo data</p>
        </div>
      </div>
    </div>
  );
}

export default IndividualLeaderboard;