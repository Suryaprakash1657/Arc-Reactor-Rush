
// Sample static data for teams
const teams = [
  { id: 1, name: "Stark Industries", members_count: 5, score: 980, avatar_color: "#d7263d" },
  { id: 2, name: "Avengers", members_count: 7, score: 870, avatar_color: "#273c75" },
  { id: 3, name: "Guardians", members_count: 4, score: 750, avatar_color: "#f46036" },
  { id: 4, name: "S.H.I.E.L.D.", members_count: 6, score: 690, avatar_color: "#1abc9c" },
  { id: 5, name: "X-Men", members_count: 5, score: 620, avatar_color: "#8e44ad" },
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


function TeamLeaderboard() {
  return (
    <>
      <div className="leaderboard-container">
        <div className="leaderboard-background"></div>

        <div className="leaderboard-content">
          <div className="leaderboard-header">
            <div className="marvel-logo-small">
              <h1>MARVEL</h1>
            </div>
            <h2 className="leaderboard-title">TEAM RANKINGS</h2>
            <p className="leaderboard-subtitle">Top Performing Squads</p>
          </div>

          <div className="leaderboard-table">
            <div className="table-header">
              <div className="col-rank">RANK</div>
              <div className="col-name">TEAM NAME</div>
              <div className="col-members">MEMBERS</div>
              <div className="col-score">SCORE</div>
            </div>

            <div className="table-body">
              {teams.length === 0 ? (
                <div className="no-data">
                  <p>No teams registered yet</p>
                </div>
              ) : (
                teams
                  .sort((a, b) => b.score - a.score)
                  .map((team, index) => (
                    <div key={team.id} className={`table-row ${getRankClass(index)}`}>
                      <div className="col-rank">
                        <span className="rank-badge">{getRankMedal(index)}</span>
                      </div>
                      <div className="col-name">
                        <div className="team-avatar" style={{ backgroundColor: team.avatar_color }}>
                          {team.name.charAt(0).toUpperCase()}
                        </div>
                        <span className="team-name">{team.name}</span>
                      </div>
                      <div className="col-members">
                        <span className="members-count">{team.members_count}</span>
                      </div>
                      <div className="col-score">
                        <span className="score-value">{team.score.toLocaleString()}</span>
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
    </>
  );
}

export default TeamLeaderboard;