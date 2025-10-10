import Team from "../models/Team.js";

export const submitScore = async (req, res) => {
  const { teamId, memberId, score } = req.body;

  try {
    const team = await Team.findById(teamId);
    if (!team) return res.status(404).json({ message: "Team not found" });

    const member = team.members.id(memberId);
    if (!member) return res.status(404).json({ message: "Member not found" });

    // Only update if the new score is higher
    if (!member.score || score > member.score) {
      member.score = score;
    }

    // Update team total using highest scores
    team.totalScore = team.members.reduce((acc, m) => acc + (m.score || 0), 0);

    await team.save();
    res.json({ message: "Score updated", team });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


export const getPlayerLeaderboard = async (req, res) => {
  try {
    const teams = await Team.find();
    const allMembers = teams.flatMap(team => team.members.map(m => ({
      memberName: m.name,
      score: m.score || 0,
      teamName: team.teamName
    })));
    allMembers.sort((a,b)=>b.score - a.score);
    res.json(allMembers);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getTeamLeaderboard = async (req, res) => {
  try {
    const teams = await Team.find();
    const teamScores = teams.map(team => ({
      teamName: team.teamName,
      totalScore: team.totalScore || 0
    }));
    teamScores.sort((a,b)=>b.totalScore - a.totalScore);
    res.json(teamScores);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
