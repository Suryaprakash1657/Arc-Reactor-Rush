import { useEffect, useState } from "react";
// 1. Import useNavigate from react-router-dom
import { useNavigate } from "react-router-dom";
import API_BASE_URL from "./apiConfig";
import "./Leaderboard.css";

const getRankClass = (index) => {
  if (index === 0) return "rank-gold";
  if (index === 1) return "rank-silver";
  if (index === 2) return "rank-bronze";
  return "";
};

const getRankMedal = (index) => {
  if (index === 0) return "🥇";
  if (index === 1) return "🥈";
  if (index === 2) return "🥉";
  return index + 1;
};

function Leaderboard() {
  const [teams, setTeams] = useState([]);
  // 2. Initialize useNavigate
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/game/leaderboard/teams`);
        const data = await res.json();

        // Map backend data to match UI structure
        const mappedTeams = data.map((team) => ({
          id: team.teamId || team.id,
          team: team.teamName || team.name,
          score: team.totalScore || 0,
        }));

        setTeams(mappedTeams);
      } catch (err) {
        console.error("Failed to fetch leaderboard:", err);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="leaderboard-container">
      <div className="leaderboard-background"></div>

      <div className="leaderboard-content">
          {/* 3. NEW: Back Button Element */}
          <button 
            className="back-button" 
            onClick={() => navigate(-1)} // Go back to the previous page (likely the game)
          >
            ← Back
          </button>

        <div className="marvel-logo-small">
          <h1>MARVEL</h1>
        </div>
        <h2 className="leaderboard-title">LEADERBOARD</h2>
        <p className="leaderboard-subtitle">Top Teams</p>

        <div className="leaderboard-table">
          <div className="table-header">
            <div className="col-rank">RANK</div>
            <div className="col-name">TEAM NAME</div>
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
                      <div className="team-avatar" style={{ backgroundColor: "#ed1d24" }}>
                        {team.team.charAt(0).toUpperCase()}
                      </div>
                      <span className="team-name">{team.team}</span>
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
          <p>@innovergence2025</p>
        </div>
      </div>
    </div>
  );
}

export default Leaderboard;